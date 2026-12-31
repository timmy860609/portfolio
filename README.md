# Design Portfolio

以 Astro、Vue 與 TypeScript 建立的設計作品集起始專案。

## 開始使用

需要 Node.js 22.23.4 以上。建議先執行 `nvm use`，使用 `.nvmrc` 指定的版本。

```sh
npm install
npm run dev
```

開發伺服器預設位於 `http://localhost:4321`。

## 常用指令

| 指令 | 用途 |
| --- | --- |
| `npm run dev` | 啟動開發伺服器 |
| `npm run check` | 執行 Astro 與 TypeScript 檢查 |
| `npm run build` | 檢查並建立正式版 |
| `npm run preview` | 預覽正式版 |

## 新增或修改專案

專案識別名稱（slug）只用小寫英文字母與連字號，例如 `mobile-bank`。顯示標題可保留年份與版本。網址、資料檔與素材資料夾共用同一個 slug。

1. 在 `src/data/projects/index.ts` 新增專案。陣列順序決定列表排序，`paginationOrder` 控制上下篇，`featuredOrder` 控制首頁精選。首頁可用 `featuredTitle` 覆寫標題。
2. 在 `src/data/projects/details/<slug>.ts` 編寫內容。一般版型可複製 `open-account.ts`，更新專案識別名稱與內容，保留符合 `StandardProjectData` 的預設匯出。路由會依檔名載入。客製版型另在 `src/pages/projects/[slug].astro` 的 `detailComponents` 登記。
3. 將圖片放進 `public/images/projects/<slug>/`，影片放進 `public/videos/<slug>/`。資料檔可從 `projectsBySlug` 取得 `assetPath` 和 `videoPath`。執行 `npm run build` 檢查。
4. 如果修改已發布的 slug，請在 `astro.config.mjs` 的 `redirects` 保留舊網址轉址。

共用元件在 `src/components/common/`，全站版型在 `src/components/layout/`，專案列表、一般內頁與客製元件分別在 `src/components/projects/` 下的 `gallery/`、`detail/` 和 `custom/`。

## 專案圖片

請到 `public/images/projects/<slug>/` 更換圖片。各專案只保留有使用或已備存的圖檔，列表頁共用的 `project-hero*.webp` 放在上一層。

| 檔名 | 用途 |
| --- | --- |
| `featured.webp` | 首頁精選 |
| `gallery.webp` | 專案列表封面，程式自動產生最大寬度 960px 的 AVIF 和 WebP 縮圖 |
| `project-cover.webp`、`project-cover_m.webp` | 專案內頁的桌機、手機主視覺 |
| `pc-*.webp`、`goal-bg.webp` | 內文圖片與設計目標背景 |
| `pagination.webp` | 上下篇縮圖，可設定 `useGalleryForPagination: true` 沿用列表封面 |

VIP 會員平台對應 `vip-member-platform/`，保足感平台對應 `life-platform/`。
更換圖片後執行 `npm run images` 或重新啟動 `npm run dev`。預覽與建置會自動更新 `src/generated/` 和 `public/generated/`，不需手動編輯產物。

## Responsive images

`npm run dev`, `npm run check`, and `npm run build` generate WebP variants and
32px blurred previews from `public/images/` with Sharp. Generated files live in
`public/generated/` and `src/generated/` and are not committed. Source
image content and encoder settings determine the output URL, so replacing an
image also changes its cache key. Run `npm run images` after editing an image
while the dev server is running.

Use `responsiveImage(sourcePath, sizes)` on content images, keeping `sizes`
aligned with the rendered layout. Images retain real `src`/`srcset` attributes
and native lazy loading without JavaScript. The shared page script promotes
images within 2000px to eager loading and removes the inline preview after
image decoding; it reconnects after Astro navigation. Page transitions wait
only for the destination HTML and the transition animation, not image downloads.

## Project videos

`FFMPEG=/path/to/ffmpeg python3 scripts/compress-videos.py` creates delivery
copies from `source-media/project-videos/` in `public/videos/`. Commit the source
MOV files, delivery MP4s, and WebP posters; FFmpeg is not required during the
Pages build. The copies use H.264/yuv420p, 30fps, 768px and 1280px widths, a
two-second keyframe interval, and fast-start metadata. Keeping the source MOV
files outside `public/` prevents them from being included in the deployed site.

The shared video loader selects the mobile copy before the first request,
preloads nearby autoplay videos within 1200px, and plays only when visible.
Offscreen videos pause without seeking. Save-Data/reduced-motion users receive
manual controls and metadata-only preloading. Manual article videos retain audio
and use their original sources.
