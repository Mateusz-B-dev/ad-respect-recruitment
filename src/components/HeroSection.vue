<script setup lang="ts">
import { useSlider } from '../composables/useSlider';
import { slides } from '../data/pageContent';

const { activeIndex, currentItem: currentSlide, next, previous } = useSlider(slides);
</script>

<template>
  <section class="mx-auto grid max-w-[1440px] overflow-hidden bg-clay lg:grid-cols-[752px_688px]" aria-labelledby="hero-title">
    <div v-reveal class="order-2 flex min-h-[560px] items-center px-6 py-20 sm:px-12 lg:order-1 lg:justify-center lg:py-0">
      <div :key="`copy-${activeIndex}`" class="w-full max-w-[599px] animate-slide-copy">
        <h1 id="hero-title" class="font-display text-[42px] font-medium leading-[1.1] tracking-[-0.025em] text-ink sm:text-[60px] sm:leading-[70px]" aria-live="polite">
          {{ currentSlide.title }}
        </h1>
        <p class="mt-11 max-w-[489px] text-base leading-6 tracking-[-0.01em]">
          {{ currentSlide.text }}
        </p>
        <div class="mt-[72px] flex flex-col gap-4 sm:flex-row sm:gap-9">
          <a class="btn btn-primary" href="#kontakt">Skontaktuj się z nami</a>
          <a class="btn btn-outline" href="#realizacje">Zobacz nasze realizacje <span aria-hidden="true">↓</span></a>
        </div>
      </div>
    </div>
    <div class="relative order-1 min-h-[420px] overflow-hidden lg:order-2 lg:h-[737px]">
      <Transition name="hero-image" mode="out-in">
        <img :key="currentSlide.image" class="h-full w-full object-cover" :src="currentSlide.image" :alt="currentSlide.alt" />
      </Transition>
      <div class="absolute bottom-0 right-0 hidden h-24 w-48 bg-mist lg:flex lg:items-center lg:justify-center lg:gap-8" aria-label="Sterowanie sliderem">
        <button class="slider-arrow" type="button" aria-label="Poprzedni slajd" @click="previous">←</button>
        <button class="slider-arrow" type="button" aria-label="Następny slajd" @click="next">→</button>
      </div>
    </div>
  </section>
</template>
