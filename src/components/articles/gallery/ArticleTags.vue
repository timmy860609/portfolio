<script setup lang="ts">
defineProps<{ tags: string[]; plainFirst?: boolean }>();
</script>

<template>
  <div class="article-tags">
    <span v-for="(tag, index) in tags" :key="tag">
      <b v-if="index || !plainFirst">#</b>{{ tag }}
    </span>
  </div>
</template>

<style scoped>
.article-tags {
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
}

.article-tags span {
  font-size: var(--font-size-body-small);
  line-height: 1.5;
  white-space: nowrap;
}

.article-tags b {
  color: var(--color-accent);
  font-weight: var(--font-weight-semibold);
}
</style>
