<script setup lang="ts">
import '@fontsource/sora/latin-400.css';
import '@fontsource/sora/latin-700.css';
import { computed } from 'vue';
import type { ProjectHeroData } from '../../../types/project';
import AppButton from '../../common/AppButton.vue';

const props = withDefaults(defineProps<ProjectHeroData>(), {
  actionLabel: '前往網站',
});

const details = computed(() => [
  { label: '專案概述', value: props.overview },
  { label: '負責項目', value: props.tags.join('、') },
  { label: '核心挑戰', value: props.challenge },
  { label: '專案成果', value: props.outcome },
]);
</script>

<template>
  <header class="project-detail-hero">
    <div class="project-detail-hero__inner">
      <div>
        <p class="project-detail-hero__year">{{ year }}</p>
        <div class="project-detail-hero__heading">
          <h1>{{ title }}</h1>
          <AppButton
            v-if="showAction && actionHref"
            :href="actionHref"
            target="_blank"
            rel="noopener noreferrer"
            variant="outline"
            fit-content
            mobile-full
            class="project-detail-hero__action"
          >
            {{ actionLabel }}
          </AppButton>
        </div>
      </div>

      <dl class="project-detail-hero__meta">
        <div v-for="item in details" :key="item.label" class="project-detail-hero__meta-item">
          <dt>{{ item.label }}</dt>
          <dd>{{ item.value }}</dd>
        </div>
      </dl>
    </div>
  </header>
</template>

<style scoped>
.project-detail-hero {
  background: #fafafa;
  color: var(--color-text-primary);
  font-size: var(--content-body-font-size);
  line-height: 1.5;
  position: relative;
  z-index: 1;
}

.project-detail-hero__inner {
  display: grid;
  gap: 24px;
  margin-inline: auto;
  padding-block: 60px;
  width: min(var(--content-width-project), calc(100% - var(--page-gutter) * 2));
}

.project-detail-hero__year {
  color: var(--color-text-secondary);
  font-weight: var(--font-weight-medium);
  letter-spacing: 0.05em;
  margin: 0;
}

.project-detail-hero__heading {
  align-items: center;
  display: flex;
  gap: 24px;
  justify-content: space-between;
}

.project-detail-hero h1 {
  font-family: 'Sora', 'Noto Sans TC', sans-serif;
  font-size: var(--font-size-detail-heading);
  font-weight: var(--font-weight-bold);
  line-height: 1.2;
  margin: 0;
  overflow-wrap: anywhere;
  text-wrap: balance;
}

.project-detail-hero .project-detail-hero__action {
  flex: none;
  padding: 11px 23px;
  font-family: 'Noto Sans TC', sans-serif;
  font-weight: var(--font-weight-bold);
}

.project-detail-hero__meta {
  display: grid;
  gap: 16px;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  margin: 0;
}

.project-detail-hero__meta-item {
  background: #f0f0f0;
  border-radius: 16px;
  font-family: 'Sora', 'Noto Sans TC', sans-serif;
  letter-spacing: 0.05em;
  overflow-wrap: anywhere;
  padding: 16px;
}

.project-detail-hero__meta-item dt {
  color: var(--color-text-secondary);
  font-size: var(--font-size-body-small);
  font-weight: var(--font-weight-semibold);
}

.project-detail-hero__meta-item dd {
  margin: 4px 0 0;
}

@media (max-width: 767px) {
  .project-detail-hero h1 {
    font-size: 24px;
  }

  .project-detail-hero__inner {
    padding-block: 32px;
  }

  .project-detail-hero__heading {
    align-items: flex-start;
    flex-direction: column;
    gap: 16px;
  }

  .project-detail-hero__meta {
    grid-template-columns: minmax(0, 1fr);
    gap: 12px;
  }
}
</style>
