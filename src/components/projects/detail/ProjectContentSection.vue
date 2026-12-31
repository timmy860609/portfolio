<script setup lang="ts">
import { computed } from 'vue';
import type {
  ProjectContentSectionData,
} from '../../../types/project';
import AppContentHeading from '../../common/AppContentHeading.vue';
import ProjectMedia from './ProjectMedia.vue';
import ResultList from './ResultList.vue';

const props = withDefaults(defineProps<ProjectContentSectionData>(), {
  density: 'default',
  gap: undefined,
  imageFit: 'natural',
  imageHeight: 560,
});

const sectionStyle = computed(() => ({
  '--content-section-gap': props.gap ? `${props.gap}px` : undefined,
}));
</script>

<template>
  <section
    class="project-content-section app-content-shell"
    :class="`project-content-section--${density}`"
    :style="sectionStyle"
  >
    <AppContentHeading
      :title="title"
      :introduction="introduction"
      spacing="compact"
    />

    <div
      class="project-content-section__body"
      :class="{ 'project-content-section__body--with-media': image || video }"
    >
      <ProjectMedia
        v-if="image || video"
        :image="image"
        :video="video"
        :fit="imageFit"
        :cover-height="imageHeight"
      />

      <slot name="after-media" />

      <ResultList
        v-if="details?.length"
        :items="details"
        :marker-color="detailMarkerColor ?? '#076ed7'"
      />

      <slot name="after-details" />

      <p v-if="conclusion" class="project-content-section__conclusion">
        {{ conclusion }}
      </p>

      <slot name="footer" />
    </div>
  </section>
</template>

<style scoped>
.project-content-section {
  --content-section-mobile-gap: 16px;
}

.project-content-section p {
  font-size: var(--content-body-font-size);
  letter-spacing: 0.9px;
  line-height: 1.6;
  margin: 0;
}

.project-content-section__body {
  display: contents;
}

.project-content-section--compact {
  --content-section-gap: 32px;
}

.project-content-section--tight {
  --content-section-gap: 24px;
}

.project-content-section--results {
  --content-section-gap: 0;
  padding-bottom: 20px;
}

.project-content-section--results :deep(.app-content-heading) {
  margin-bottom: 56px;
}

.project-content-section--results :deep(.project-media) {
  margin-bottom: 24px;
}

.project-content-section--caption {
  --content-section-gap: 0;
}

.project-content-section--caption :deep(.app-content-heading) {
  margin-bottom: 64px;
}

.project-content-section--caption :deep(.project-media) {
  margin-bottom: 24px;
}

@media (max-width: 767px) {
  .project-content-section--results :deep(.app-content-heading),
  .project-content-section--caption :deep(.app-content-heading) {
    margin-bottom: 0;
  }

  .project-content-section--results :deep(.project-media),
  .project-content-section--caption :deep(.project-media) {
    margin-bottom: 0;
  }

  .project-content-section__body--with-media {
    display: flex;
    flex-direction: column;
    gap: 20px;
  }
}
</style>
