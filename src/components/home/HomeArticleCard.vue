<script setup lang="ts">
import '@fontsource/sora/latin-400.css';
import '@fontsource/sora/latin-600.css';
import type { ArticleItem } from '../../data/articles';
import { withBase } from '../../utils/basePath';
import ArticleTags from '../articles/gallery/ArticleTags.vue';
import ArticleThumbnail from '../articles/gallery/ArticleThumbnail.vue';

defineProps<{ article: ArticleItem }>();

// Account for the crop when choosing a responsive image source.
const coverSizes = '(max-width: 767px) calc((100vw - 40px) * 1.5), (max-width: 1023px) calc((100vw - 96px) / 2), (max-width: 1248px) calc((100vw - 144px) / 2), 552px';
</script>

<template>
  <a class="home-article" :href="withBase(`/articles/${article.slug}`)">
    <ArticleThumbnail
      class="home-article__cover"
      :style="{ '--cover-origin': article.coverPosition }"
      :src="article.cover"
      :alt="article.coverAlt"
      :scale="article.coverScale"
      :position="article.coverPosition"
      :sizes="coverSizes"
    />
    <div>
      <ArticleTags
        class="home-article__tags"
        :tags="article.tags"
        :plain-first="article.tags[0] === 'A11y'"
      />
      <h3>{{ article.title }}</h3>
    </div>
  </a>
</template>

<style scoped>
.home-article {
  display: grid;
  gap: 17px;
  color: #bcbcbc;
  text-decoration: none;
}

.home-article .home-article__cover {
  aspect-ratio: 3 / 2;
  width: 100%;
  height: auto;
  background: #fff;
}

.home-article__cover :deep(img) {
  transform-origin: var(--cover-origin, center);
}

.home-article__tags {
  font-family: 'Sora', 'Noto Sans TC', sans-serif;
}

h3 {
  margin: 0;
  font-family: 'Noto Sans TC', sans-serif;
  font-size: var(--font-size-item-heading);
  font-weight: var(--font-weight-medium);
  line-height: 1.5;
}

.home-article:focus-visible {
  outline: 3px solid var(--color-accent);
  outline-offset: 4px;
}

@media (max-width: 767px) {
  .home-article h3 {
    color: white;
  }
}

@media (min-width: 768px) and (hover: hover) and (pointer: fine) {
  .home-article__cover {
    filter: var(--cover-filter);
  }

  .home-article:is(:hover, :focus-visible) .home-article__cover {
    filter: none;
  }

  .home-article:is(:hover, :focus-visible) h3 {
    color: #fff;
  }
}

@media (prefers-reduced-motion: no-preference) {
  .home-article__cover {
    transition: filter 520ms cubic-bezier(0.22, 1, 0.36, 1);
  }

  h3 {
    transition: color 180ms ease;
  }
}
</style>
