<script setup lang="ts">
import { onBeforeUnmount, onMounted, ref } from 'vue';

const isVisible = ref(false);
let scrollAnimationFrame = 0;

const updateVisibility = () => {
  scrollAnimationFrame = 0;
  isVisible.value = window.scrollY > Math.max(window.innerHeight * 0.6, 480);
};

const requestVisibilityUpdate = () => {
  if (scrollAnimationFrame) return;
  scrollAnimationFrame = window.requestAnimationFrame(updateVisibility);
};

const scrollToTop = () => {
  const reduceMotion = window.matchMedia(
    '(prefers-reduced-motion: reduce)',
  ).matches;

  window.scrollTo({
    top: 0,
    behavior: reduceMotion ? 'auto' : 'smooth',
  });
};

onMounted(() => {
  updateVisibility();
  window.addEventListener('scroll', requestVisibilityUpdate, { passive: true });
});

onBeforeUnmount(() => {
  window.removeEventListener('scroll', requestVisibilityUpdate);
  if (scrollAnimationFrame) window.cancelAnimationFrame(scrollAnimationFrame);
});
</script>

<template>
  <button
    class="go-top-button"
    :class="{ 'go-top-button--visible': isVisible }"
    type="button"
    aria-label="回到頁首"
    :aria-hidden="!isVisible"
    :tabindex="isVisible ? 0 : -1"
    @click="scrollToTop"
  >
    Top
  </button>
</template>

<style scoped>
.go-top-button {
  --go-top-size: 56px;

  background: #323232;
  block-size: var(--go-top-size);
  border: 1px solid #323232;
  border-radius: 50%;
  bottom: max(32px, env(safe-area-inset-bottom));
  color: #fff;
  cursor: pointer;
  display: grid;
  font-family: inherit;
  font-size: 16px;
  font-weight: var(--font-weight-medium);
  inline-size: var(--go-top-size);
  line-height: 1.5;
  opacity: 0;
  padding: 0;
  place-items: center;
  pointer-events: none;
  position: fixed;
  right: max(32px, env(safe-area-inset-right));
  transform: translateY(12px);
  transition:
    background-color 160ms ease,
    border-color 160ms ease,
    color 160ms ease,
    opacity 200ms ease,
    transform 200ms ease,
    visibility 200ms ease;
  visibility: hidden;
  z-index: 40;
}

.go-top-button--visible {
  opacity: 1;
  pointer-events: auto;
  transform: translateY(0);
  visibility: visible;
}

@media (hover: hover) and (pointer: fine) {
  .go-top-button:hover {
    background: #00d3f8;
    border-color: #00d3f8;
    color: #323232;
  }
}

.go-top-button:focus-visible {
  outline: 3px solid #00d3f8;
  outline-offset: 3px;
}

@media (max-width: 767px) {
  .go-top-button {
    --go-top-size: 48px;

    bottom: max(20px, env(safe-area-inset-bottom));
    font-size: 14px;
    right: max(20px, env(safe-area-inset-right));
  }
}

@media (prefers-reduced-motion: reduce) {
  .go-top-button {
    transition: none;
  }
}
</style>
