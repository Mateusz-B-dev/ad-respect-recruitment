<script setup lang="ts">
import type { Service } from '../types/content';

defineProps<{
  service: Service;
}>();
</script>

<template>
  <article class="service-card">
    <div>
      <img class="h-12 w-12 object-contain" :src="service.icon" alt="" />
      <h3 class="mt-8 font-display text-[28px] font-medium leading-[1.15] tracking-[-0.04em]">{{ service.title }}</h3>
      <p class="mt-3 text-sm leading-6 tracking-[-0.01em]">{{ service.text }}</p>
    </div>
    <a class="learn-link" href="#kontakt">{{ service.cta }} <span aria-hidden="true">→</span></a>
  </article>
</template>
