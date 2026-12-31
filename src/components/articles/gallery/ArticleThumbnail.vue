<script setup lang="ts">
import { responsiveImage } from '../../../utils/responsiveImage';
import { computed } from 'vue';

const props = withDefaults(defineProps<{
  src: string;
  alt: string;
  sizes?: string;
  scale?: number;
  position?: string;
  priority?: boolean;
}>(), {
  sizes: '(max-width: 767px) calc(100vw - 40px), 320px',
  scale: 1,
  position: 'center',
  priority: false,
});

const imageStyle = computed(() => ({
  '--article-thumbnail-scale': props.scale,
  objectPosition: props.position,
}));

</script>

<template>
  <div class="article-thumbnail">
    <img
      v-bind="responsiveImage(src, sizes)"
      :alt="alt"
      :style="imageStyle"
      :loading="priority ? 'eager' : 'lazy'"
      decoding="async"
      :fetchpriority="priority ? 'high' : 'low'"
    />
  </div>
</template>

<style scoped>
.article-thumbnail {
  flex: 0 0 320px;
  height: 220px;
  border-radius: 16px;
  overflow: hidden;
  position: relative;
  width: 320px;
}

@media (max-width: 767px) {
  .article-thumbnail {
    aspect-ratio: 3 / 2;
    flex-basis: auto;
    height: auto;
    width: 100%;
  }
}

.article-thumbnail img {
  display: block;
  height: 100%;
  object-fit: cover;
  transform: scale(var(--article-thumbnail-scale));
  width: 100%;
}

</style>
