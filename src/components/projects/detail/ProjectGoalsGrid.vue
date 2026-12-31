<script setup lang="ts">
import '@fontsource/sora/latin-600.css';
import { computed } from 'vue';
import type { ProjectGoalItem } from '../../../types/project';
import { withBase } from '../../../utils/basePath';

const props = withDefaults(
  defineProps<{
    goals: ProjectGoalItem[];
    variant?: 'default' | 'compact';
    accentColor?: string;
    accentGradient?: string;
    backgroundColor?: string;
    backgroundGradient?: string;
    backgroundImage?: string;
    headingColor?: string;
    textColor?: string;
  }>(),
  {
    accentColor: '#076ed7',
    accentGradient: undefined,
    backgroundColor: '#fff',
    backgroundGradient: undefined,
    backgroundImage: undefined,
    headingColor: undefined,
    textColor: '#323232',
  },
);

const gridStyle = computed(() => ({
  '--goal-accent': props.accentColor,
  '--goal-accent-gradient': props.accentGradient,
  '--goal-background': props.backgroundColor,
  '--goal-columns': props.goals.length === 3 ? 3 : 2,
  '--goal-heading': props.headingColor ?? props.textColor,
  '--goal-text': props.textColor,
  backgroundImage: props.backgroundGradient
    ?? (props.backgroundImage ? `url(${withBase(props.backgroundImage)})` : undefined),
}));
</script>

<template>
  <ol
    class="project-goals-grid"
    :class="{
      'project-goals-grid--gradient': accentGradient,
      'project-goals-grid--compact': variant === 'compact',
    }"
    :style="gridStyle"
  >
    <li v-for="goal in goals" :key="goal.number">
      <span>{{ goal.number }}</span>
      <h3 class="project-goals-grid__title">{{ goal.title }}</h3>
      <p class="project-goals-grid__description">{{ goal.description }}</p>
    </li>
  </ol>
</template>

<style scoped>
.project-goals-grid {
  --goal-title-size: 24px;
  background-color: var(--goal-background);
  background-position: center;
  background-repeat: no-repeat;
  background-size: cover;
  border-radius: 24px;
  display: grid;
  gap: 40px;
  grid-template-columns: repeat(var(--goal-columns), minmax(0, 1fr));
  list-style: none;
  margin: 0;
  overflow: hidden;
  padding: 40px;
}

.project-goals-grid > li {
  display: flex;
  flex-direction: column;
  gap: 0;
  min-width: 0;
}

.project-goals-grid span {
  color: var(--goal-accent);
  font-size: var(--font-size-item-heading);
  font-weight: var(--font-weight-bold);
  line-height: 1.35;
}

.project-goals-grid__title {
  color: var(--goal-heading);
  font-size: var(--goal-title-size);
  font-weight: var(--font-weight-bold);
  line-height: 1.5;
  margin: 0;
}

.project-goals-grid__description {
  color: var(--goal-text);
  font-size: var(--content-body-font-size);
  letter-spacing: var(--content-copy-letter-spacing, 0.9px);
  line-height: 1.6;
  margin: 0;
}

.project-goals-grid--gradient span,
.project-goals-grid--gradient .project-goals-grid__title {
  background-image: var(--goal-accent-gradient);
  background-repeat: no-repeat;
  background-size: 100% 100%;
  background-clip: text;
  color: transparent;
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
}

.project-goals-grid--gradient .project-goals-grid__title {
  width: fit-content;
}

.project-goals-grid--compact span {
  font-family: 'Sora', sans-serif;
  font-weight: var(--font-weight-semibold);
  line-height: 1.25;
}

.project-goals-grid--compact .project-goals-grid__title {
  font-family: 'Noto Sans TC', sans-serif;
}

.project-goals-grid--compact .project-goals-grid__description {
  font-family: 'PingFang TC', 'Noto Sans TC', sans-serif;
  font-size: var(--font-size-body-small);
  letter-spacing: normal;
  line-height: 1.5;
  margin-top: 12px;
  text-align: justify;
}

@media (max-width: 767px) {
  .project-goals-grid {
    --goal-title-size: 20px;
    border-radius: 16px;
    gap: 28px;
    grid-template-columns: 1fr;
    padding: 28px 24px;
  }
}
</style>
