<script setup lang="ts">
import { provide } from 'vue';
import type {
  StandardProjectData,
  ProjectPaginationData,
} from '../../../types/project';
import ProjectContentSection from './ProjectContentSection.vue';
import ProjectCover from './ProjectCover.vue';
import ProjectDetailHero from './ProjectDetailHero.vue';
import ProjectGoalsSection from './ProjectGoalsSection.vue';
import ProjectPagination from './ProjectPagination.vue';
import {
  optimizedProjectImagesKey,
  type OptimizedProjectImages,
} from '../../../utils/projectImageAssets';

const props = withDefaults(defineProps<StandardProjectData & {
  pagination: ProjectPaginationData;
  optimizedImages?: OptimizedProjectImages;
}>(), {
  optimizedImages: () => ({}),
});

provide(optimizedProjectImagesKey, props.optimizedImages);
</script>

<template>
  <article class="standard-project-detail">
    <ProjectCover v-bind="cover" />
    <ProjectDetailHero v-bind="hero" />

    <div class="standard-project-detail__content detail-content-layout">
      <ProjectGoalsSection v-if="!goalsAfterFirstSection" v-bind="goals" />
      <template v-for="(section, index) in sections" :key="section.title">
        <ProjectContentSection v-bind="section" />
        <ProjectGoalsSection
          v-if="goalsAfterFirstSection && index === 0"
          v-bind="goals"
        />
      </template>
    </div>

    <ProjectPagination v-bind="pagination" />
  </article>
</template>

<style scoped>
.standard-project-detail {
  background: #eee;
  color: #323232;
}

.standard-project-detail__content {
  --detail-content-mobile-gap: 64px;
}
</style>
