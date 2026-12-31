<script setup lang="ts">
import AppButton from '../common/AppButton.vue';
import { projectsLink, resume } from '../../data/site';
import { homeHero } from '../../data/home';
import LogoPathAnimation from './LogoPathAnimation.vue';
import { withBase } from '../../utils/basePath';
</script>

<template>
  <section class="hero-kv" aria-labelledby="hero-tagline" data-node-id="5756:16008">
    <div class="hero-kv__stage">
      <picture class="hero-kv__background" aria-hidden="true">
        <source
          media="(max-width: 767px)"
          type="image/avif"
          :srcset="withBase('/images/home/kv-new/hero-bg_m.avif')"
        />
        <source
          media="(min-width: 768px) and (max-width: 1023px)"
          type="image/avif"
          :srcset="withBase('/images/home/kv-new/hero-bg_p.avif')"
        />
        <source
          media="(min-width: 1024px)"
          type="image/avif"
          :srcset="withBase('/images/home/kv-new/hero-bg_w.avif')"
        />
        <source
          media="(max-width: 767px)"
          :srcset="withBase('/images/home/kv-new/hero-bg_m.webp')"
        />
        <source
          media="(min-width: 768px) and (max-width: 1023px)"
          :srcset="withBase('/images/home/kv-new/hero-bg_p.webp')"
        />
        <img
          :src="withBase('/images/home/kv-new/hero-bg_w.webp')"
          alt=""
          loading="eager"
          decoding="async"
          fetchpriority="high"
        />
      </picture>

      <div class="hero-kv__content">
        <div class="hero-kv__brand">
          <LogoPathAnimation class="hero-kv__logo" :label="homeHero.logoAlt" />
          <h1 id="hero-tagline">{{ homeHero.tagline }}</h1>
        </div>
        <p class="hero-kv__description">
          <span v-for="line in homeHero.descriptions" :key="line">{{ line }}</span>
        </p>
        <div class="hero-kv__actions">
          <AppButton
            :href="resume.href"
            :download="resume.download"
            variant="outline"
            size="l"
            fit-content
          >
            {{ resume.label }}
          </AppButton>
          <AppButton :href="projectsLink.to" variant="primary" size="l" fit-content>
            {{ projectsLink.label }}
          </AppButton>
        </div>
      </div>

      <a
        class="hero-kv__scroll-cue"
        href="#featured-projects"
        aria-label="向下捲動至精選案例"
      >
        <span aria-hidden="true">Scroll</span>
        <svg width="20" height="12" viewBox="0 0 20 12" fill="none" aria-hidden="true">
          <path d="M2 2.5 10 9l8-6.5" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" />
        </svg>
      </a>
    </div>
  </section>
</template>

<style scoped>
.hero-kv {
  background: linear-gradient(180deg, #fdfdfd 0%, #d2d2d2 104.67%);
  height: 100svh;
  margin-top: -72px;
  min-height: 620px;
  overflow: hidden;
  position: relative;
  width: 100%;
  z-index: 1;
}

.hero-kv__stage {
  height: 100%;
  inset: 0;
  isolation: isolate;
  position: absolute;
  width: 100%;
}

.hero-kv__background {
  display: block;
  height: 100%;
  inset: 0;
  max-width: none;
  object-fit: cover;
  object-position: center bottom;
  pointer-events: none;
  position: absolute;
  width: 100%;
  z-index: 0;
}

.hero-kv__background img {
  display: block;
  height: 100%;
  object-fit: cover;
  object-position: center bottom;
  width: 100%;
}

.hero-kv__content {
  align-items: center;
  display: flex;
  flex-direction: column;
  left: 50%;
  position: absolute;
  top: 27.5%;
  transform: translateX(-50%);
  width: min(53.90625vw, calc(100% - 48px));
  z-index: 2;
}

.hero-kv__brand {
  align-items: center;
  display: flex;
  flex-direction: column;
  gap: clamp(26px, 2.1875vw, 42px);
  width: 100%;
}

.hero-kv__logo {
  display: block;
  height: auto;
  width: 100%;
}

.hero-kv__brand h1 {
  color: #323232;
  font-size: clamp(24px, 2.0833vw, 40px);
  font-weight: var(--font-weight-medium);
  letter-spacing: 0.12em;
  line-height: 1.2;
  margin: 0;
  text-align: center;
  white-space: nowrap;
}

.hero-kv__actions {
  display: flex;
  gap: 11px;
  margin-top: clamp(28px, 3vw, 48px);
}

.hero-kv__description {
  color: var(--color-text-secondary);
  display: grid;
  font-size: 24px;
  line-height: 1.5;
  margin: 8px 0 0;
  text-align: center;
  text-wrap: balance;
}

.hero-kv__scroll-cue {
  align-items: center;
  bottom: clamp(24px, 4svh, 44px);
  color: var(--color-text-primary);
  display: flex;
  flex-direction: column;
  font-size: 12px;
  font-weight: var(--font-weight-medium);
  gap: 8px;
  left: 50%;
  letter-spacing: 0.12em;
  line-height: 1.25;
  padding: 10px 18px;
  position: absolute;
  text-decoration: none;
  transform: translateX(-50%);
  z-index: 3;
}

.hero-kv__scroll-cue span,
.hero-kv__scroll-cue svg {
  opacity: 0.76;
  transition: opacity 180ms ease;
}

.hero-kv__scroll-cue span {
  padding-left: 0.12em;
}

@media (prefers-reduced-motion: no-preference) {
  .hero-kv__description {
    --slide-interval: 3s;
    overflow: hidden;
  }

  .hero-kv__description span {
    grid-area: 1 / 1;
    opacity: 0;
    animation: hero-description calc(2 * var(--slide-interval)) ease-in-out infinite;
  }

  .hero-kv__description span:nth-child(2) {
    animation-delay: var(--slide-interval);
  }

  .hero-kv__scroll-cue svg {
    animation: scroll-hint 2.8s ease-in-out infinite;
  }
}

@keyframes hero-description {
  0% {
    opacity: 0;
    transform: translateY(0.6em);
  }

  8%, 42% {
    opacity: 1;
    transform: translateY(0);
  }

  50%, 100% {
    opacity: 0;
    transform: translateY(-0.6em);
  }
}

@keyframes scroll-hint {
  0%, 60%, 100% {
    transform: translateY(0);
  }

  80% {
    transform: translateY(4px);
  }
}

@media (hover: hover) and (pointer: fine) {
  .hero-kv__scroll-cue:hover :is(span, svg) {
    opacity: 1;
  }
}

.hero-kv__scroll-cue:focus-visible {
  outline: 2px solid currentColor;
  outline-offset: 2px;
  border-radius: 8px;
}

@media (width > 1024px) {
  .hero-kv__actions .app-button {
    font-size: 20px;
  }
}

@media (max-width: 1024px) {
  .hero-kv__content {
    width: min(82vw, 820px);
  }

  .hero-kv__brand {
    gap: 30px;
  }

  .hero-kv__brand h1 {
    font-size: clamp(22px, 3.2vw, 32px);
  }

  .hero-kv__description {
    font-size: clamp(16px, 1.8vw, 18px);
  }

}

@media (max-width: 1023px) {
  .hero-kv {
    margin-top: -44px;
  }
}

@media (max-width: 767px) {
  .hero-kv {
    min-height: 560px;
  }

  .hero-kv__content {
    width: 100%;
  }

  .hero-kv__brand,
  .hero-kv__description {
    max-width: calc(100% - 40px);
  }

  .hero-kv__brand {
    gap: 26px;
  }

  .hero-kv__brand h1 {
    font-size: clamp(20px, 4.5vw, 22px);
    letter-spacing: 0.07em;
    text-wrap: balance;
    white-space: normal;
  }

  .hero-kv__actions {
    margin-top: clamp(24px, 4svh, 36px);
    padding-inline: 16px;
    width: 100%;
  }

  .hero-kv__actions .app-button {
    flex: 1 1 0;
    max-width: none;
    padding-block: 8px;
  }

  .hero-kv__description {
    font-size: 18px;
    text-wrap: wrap;
  }
}

@media (min-width: 768px) and (max-height: 700px) {
  .hero-kv__actions {
    margin-top: 24px;
  }

  .hero-kv__content {
    top: 23%;
  }
}
</style>
