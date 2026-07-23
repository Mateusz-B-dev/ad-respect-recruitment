import { computed, onMounted, onUnmounted, ref } from 'vue';

export function useSlider<T>(items: readonly T[], intervalMs = 6000) {
  const activeIndex = ref(0);
  const currentItem = computed(() => items[activeIndex.value]);
  let intervalId: number | undefined;

  const goTo = (index: number) => {
    activeIndex.value = (index + items.length) % items.length;
  };

  const next = () => goTo(activeIndex.value + 1);
  const previous = () => goTo(activeIndex.value - 1);

  onMounted(() => {
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (!prefersReducedMotion) {
      intervalId = window.setInterval(next, intervalMs);
    }
  });

  onUnmounted(() => {
    if (intervalId) window.clearInterval(intervalId);
  });

  return {
    activeIndex,
    currentItem,
    goTo,
    next,
    previous,
  };
}
