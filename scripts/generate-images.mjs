import { readdir, readFile, mkdir, writeFile, access, unlink } from 'node:fs/promises';
import { createHash } from 'node:crypto';
import sharp from 'sharp';

const output = 'public/generated/responsive';
const astroImages = 'src/generated/project-images';
const astroDetails = new Set(['smart-fitness', 'mobile-bank']);
await mkdir(output, { recursive: true });
await mkdir('src/generated', { recursive: true });
async function walk(directory) {
  const files = [];
  for (const entry of await readdir(directory, { withFileTypes: true })) {
    const path = `${directory}/${entry.name}`;
    // Social crawlers use the original JPEGs, not responsive page images.
    if (path === 'public/images/og') continue;
    if (entry.isDirectory()) files.push(...await walk(path));
    else if (/\.(webp|png|jpe?g)$/i.test(path)) files.push(path);
  }
  return files.sort();
}
const manifest = {};
const galleries = {};
const galleryOutput = 'public/generated/gallery';
await mkdir(galleryOutput, { recursive: true });
const generatedFiles = new Set();
const astroFiles = new Set();
for (const path of await walk('public/images')) {
  // Astro's getImage needs importable sources under src. Keep the editable
  // originals with the other project images and refresh only changed copies.
  const project = path.match(/^public\/images\/projects\/([^/]+)\/([^/]+)$/);
  if (project) {
    const [, folder, name] = project;
    if (name === 'gallery.webp') {
      const bytes = await readFile(path);
      const hash = createHash('sha256').update(bytes).update('gallery-v1').digest('hex').slice(0, 12);
      const base = `${folder}-${hash}-960`;
      const { width, height } = await sharp(bytes).metadata();
      for (const format of ['avif', 'webp']) {
        const target = `${galleryOutput}/${base}.${format}`;
        generatedFiles.add(target);
        try { await access(target); }
        catch {
          await sharp(bytes).resize({ width: 960, withoutEnlargement: true })
            .toFormat(format, { quality: format === 'avif' ? 55 : 82 }).toFile(target);
        }
      }
      galleries[folder] = { imageSmall: `/generated/gallery/${base}.webp`, width, height };
      continue;
    }
    const detail = astroDetails.has(folder) && /^(pc-\d+|project-cover(_m)?)\.webp$/.test(name);
    if (name === 'featured.webp' || detail) {
      const target = `${astroImages}/${folder}/${name}`;
      astroFiles.add(target);
      const source = await readFile(path);
      await mkdir(`${astroImages}/${folder}`, { recursive: true });
      const existing = await readFile(target).catch(error => {
        if (error.code !== 'ENOENT') throw error;
      });
      if (!existing?.equals(source)) await writeFile(target, source);
      continue;
    }
  }
  const bytes = await readFile(path);
  const metadata = await sharp(bytes).metadata();
  if (!metadata.width || !metadata.height || metadata.pages > 1) continue;
  // Include encoder settings in the cache key; source edits get new immutable URLs.
  const hash = createHash('sha256').update(bytes).update('webp-q82-v1').digest('hex').slice(0,16);
  const widths = [...new Set([384, 768, 1280, 1920, 2880, metadata.width].filter(w => w <= metadata.width))].sort((a,b)=>a-b);
  const variants = [];
  for (const width of widths) {
    const name = `${hash}-${width}.webp`;
    generatedFiles.add(`${output}/${name}`);
    try { await access(`${output}/${name}`); }
    catch { await sharp(bytes).resize({ width, withoutEnlargement: true }).webp({ quality: 82 }).toFile(`${output}/${name}`); }
    variants.push({ width, src: `/generated/responsive/${name}` });
  }
  const preview = await sharp(bytes).resize({ width: 32 }).blur(1).webp({ quality: 35 }).toBuffer();
  manifest[path.slice('public'.length)] = { width: metadata.width, height: metadata.height, variants, placeholder: `data:image/webp;base64,${preview.toString('base64')}` };
}
for (const directory of [output, galleryOutput]) {
  for (const entry of await readdir(directory, { withFileTypes: true })) {
    const file = `${directory}/${entry.name}`;
    if (entry.isFile() && /\.(avif|webp)$/.test(entry.name) && !generatedFiles.has(file)) {
      await unlink(file);
    }
  }
}
await writeFile('src/generated/galleries.json', JSON.stringify(galleries));
await mkdir(astroImages, { recursive: true });
for (const path of await walk(astroImages)) {
  if (!astroFiles.has(path)) await unlink(path);
}
await writeFile('src/generated/images.json', JSON.stringify(manifest));
console.log(`Generated responsive image metadata for ${Object.keys(manifest).length} images.`);
