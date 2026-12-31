<script setup lang="ts">
import type { ProjectPaginationData } from '../../../types/project';
import ProjectPagination from '../../projects/detail/ProjectPagination.vue';

defineProps<ProjectPaginationData>();
</script>

<template>
  <ProjectPagination
    class="article-pagination"
    :previous="previous"
    :next="next"
    aria-label="其他文章"
    previous-label="上一篇"
    next-label="下一篇"
    variant="article"
  />
</template>
