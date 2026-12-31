<script setup lang="ts">
import { provide } from 'vue';
import {
  mobileBankBackground,
  mobileBankCarbonTracking,
  mobileBankCover,
  mobileBankDesignGoals,
  mobileBankDesignSystem,
  mobileBankGroupAssets,
  mobileBankHero,
  mobileBankInvestmentServices,
  mobileBankLoggedOutExperience,
  mobileBankMembershipBenefits,
  mobileBankPersonalizedHome,
  mobileBankResults,
  mobileBankTransferFlow,
} from '../../../data/projects/details/mobile-bank';
import { getProjectPagination } from '../../../data/projects/pagination';
import ProjectContentSection from '../detail/ProjectContentSection.vue';
import ProjectCover from '../detail/ProjectCover.vue';
import ProjectDetailHero from '../detail/ProjectDetailHero.vue';
import ProjectGoalsSection from '../detail/ProjectGoalsSection.vue';
import ProjectPagination from '../detail/ProjectPagination.vue';
import {
  optimizedProjectImagesKey,
  type OptimizedProjectImages,
} from '../../../utils/projectImageAssets';

const props = withDefaults(defineProps<{
  optimizedImages?: OptimizedProjectImages;
}>(), {
  optimizedImages: () => ({}),
});

provide(optimizedProjectImagesKey, props.optimizedImages);

const pagination = getProjectPagination('mobile-bank');
</script>

<template>
  <article class="mobile-bank-detail">
    <ProjectCover v-bind="mobileBankCover" />
    <ProjectDetailHero v-bind="mobileBankHero" />
    <div class="mobile-bank-detail__content">
      <ProjectContentSection v-bind="mobileBankBackground" />
      <ProjectGoalsSection v-bind="mobileBankDesignGoals" />
      <ProjectContentSection v-bind="mobileBankDesignSystem" />
      <ProjectContentSection v-bind="mobileBankLoggedOutExperience" />
      <ProjectContentSection v-bind="mobileBankPersonalizedHome" />
      <ProjectContentSection v-bind="mobileBankInvestmentServices" />
      <ProjectContentSection v-bind="mobileBankGroupAssets" />
      <ProjectContentSection
        v-for="section in mobileBankMembershipBenefits"
        :key="section.title"
        v-bind="section"
      />
      <ProjectContentSection v-bind="mobileBankTransferFlow" />
      <ProjectContentSection v-bind="mobileBankCarbonTracking" />
      <ProjectContentSection v-bind="mobileBankResults" />
    </div>
    <ProjectPagination v-bind="pagination" />
  </article>
</template>

<style scoped>
.mobile-bank-detail {
  background: #eee;
}

.mobile-bank-detail__content {
  display: flex;
  flex-direction: column;
  gap: 120px;
  padding: 60px var(--page-gutter) 120px;
}

@media (max-width: 767px) {
  .mobile-bank-detail__content {
    gap: 64px;
    padding-block: 48px 80px;
  }
}
</style>
