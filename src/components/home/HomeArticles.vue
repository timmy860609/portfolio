<script setup lang="ts">
import { homeArticles } from '../../data/articles';
import AppButton from '../common/AppButton.vue';
import AppSectionHeader from '../common/AppSectionHeader.vue';
import HomeArticleCard from './HomeArticleCard.vue';
</script>

<template>
  <section
    class="home-articles"
    aria-labelledby="home-articles-title"
  >
    <div class="home-articles__inner">
      <AppSectionHeader
        class="home-articles__header"
        title="專欄分享"
        title-id="home-articles-title"
        subtitle="這裡記錄了我在設計路途中遇到的趣事"
        tone="dark"
      >
        <AppButton
          href="/articles"
          variant="light-outline"
          size="s-wide"
          fit-content
        >
          更多文章
        </AppButton>
      </AppSectionHeader>

      <nav class="home-articles__content" aria-label="精選專欄文章">
        <HomeArticleCard
          v-for="article in homeArticles"
          :key="article.slug"
          :article="article"
        />
      </nav>
    </div>
  </section>
</template>

<style scoped>
.home-articles {
  background: #131313;
  color: #fff;
  display: flex;
  justify-content: center;
  width: 100%;
}

.home-articles__inner {
  display: flex;
  flex-direction: column;
  gap: 40px;
  max-width: var(--layout-shell-width);
  padding: 60px var(--layout-gutter);
  width: 100%;
}

.home-articles__header {
  --section-subtitle-color: #e3e3e3;
}

.home-articles__content {
  align-items: start;
  display: grid;
  gap: 48px;
  grid-template-columns: repeat(3, minmax(0, 1fr));
}

@media (max-width: 1023px) {
  .home-articles__content {
    gap: 24px;
  }
}

@media (max-width: 767px) {
  .home-articles__inner {
    gap: 32px;
    padding-block: 56px;
  }

  .home-articles__content {
    gap: 32px;
    grid-template-columns: 1fr;
  }
}
</style>
