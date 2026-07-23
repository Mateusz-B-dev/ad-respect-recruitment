<script setup lang="ts">
import { computed, ref } from 'vue';
import { gallery } from '../data/pageContent';

const initialItemsCount = 6;
const expanded = ref(false);
const visibleGallery = computed(() => (expanded.value ? gallery : gallery.slice(0, initialItemsCount)));
</script>

<template>
  <section id="realizacje" class="bg-clay px-4 py-24 sm:px-6 lg:py-[120px]" aria-labelledby="projects-title">
    <div v-reveal class="mx-auto max-w-[1120px]">
      <p class="eyebrow text-forest">Realizacje</p>
      <h2 id="projects-title" class="section-title mt-4">Nasze <em>projekty</em></h2>
    </div>
    <div id="gallery-list" class="gallery-wrap mx-auto mt-24 max-w-[1440px]">
      <figure v-for="(photo, index) in visibleGallery" :key="photo" v-reveal class="gallery-photo" :class="`photo-${index}`">
        <img :src="photo" :alt="`Realizacja ogrodu GiardDesign ${index + 1}`" loading="lazy" />
      </figure>
    </div>
    <div class="mt-10 flex justify-center">
      <button class="btn btn-dark" type="button" :aria-expanded="expanded" aria-controls="gallery-list" @click="expanded = !expanded">
        {{ expanded ? 'Zwiń' : 'Rozwiń' }} <span aria-hidden="true">{{ expanded ? '↑' : '↓' }}</span>
      </button>
    </div>
  </section>
</template>
