import type {
  ProjectPaginationData,
  ProjectPaginationItem,
} from '../../types/project';
import { projects, projectsBySlug } from './index';
import { getCircularNeighbors } from '../../utils/circularNeighbors';

const projectOrder = projects
  .filter((project) => project.showInGallery !== false)
  .sort((a, b) => (a.paginationOrder ?? Infinity) - (b.paginationOrder ?? Infinity))
  .map((project) => project.slug);

function createPaginationItem(slug: string): ProjectPaginationItem {
  const project = projectsBySlug[slug];

  return {
    title: project.title,
    tags: project.tags,
    href: `/projects/${slug}`,
    image: project.useGalleryForPagination ? project.image : `${project.assetPath}/pagination.webp`,
    imageAlt: project.title,
  };
}

export function getProjectPagination(
  slug: string,
): ProjectPaginationData {
  const matchedIndex = projectOrder.indexOf(slug);
  const { previous, next } = getCircularNeighbors(projectOrder, matchedIndex);

  return {
    previous: createPaginationItem(previous),
    next: createPaginationItem(next),
  };
}
