<script setup lang="ts">
import {
  hiringCover,
  hiringContentSections,
  hiringBackground,
  hiringHero,
  hiringDesignGoals,
} from '../../../data/projects/details/hiring';
import { getProjectPagination } from '../../../data/projects/pagination';
import AppContentHeading from '../../common/AppContentHeading.vue';
import ProjectCover from '../detail/ProjectCover.vue';
import ProjectContentSection from '../detail/ProjectContentSection.vue';
import ProjectDetailHero from '../detail/ProjectDetailHero.vue';
import ProjectGoalsSection from '../detail/ProjectGoalsSection.vue';
import ProjectPagination from '../detail/ProjectPagination.vue';

const pagination = getProjectPagination('hiring');
</script>

<template>
  <article class="hiring-detail">
    <ProjectCover v-bind="hiringCover" />
    <ProjectDetailHero v-bind="hiringHero" />
    <div class="hiring-detail__content detail-content-layout">
      <AppContentHeading v-bind="hiringBackground" spacing="compact" />
      <ProjectGoalsSection v-bind="hiringDesignGoals" />
      <ProjectContentSection
        v-for="section in hiringContentSections"
        :key="section.title"
        v-bind="section"
      />
    </div>
    <ProjectPagination v-bind="pagination" />
  </article>
</template>

<style scoped>
.hiring-detail {
  background: #eee;
}

.hiring-detail__content {
  color: var(--color-text-primary);
  --detail-content-mobile-gap: 64px;
  --detail-content-mobile-padding: 48px var(--page-gutter) 80px;
  --detail-content-padding: 60px var(--page-gutter) 120px;
}
</style>
