<script setup lang="ts">
import { services } from '../data/pageContent';
import ServiceCard from './ServiceCard.vue';
</script>

<template>
  <section id="oferta" class="bg-mist px-6 py-24 sm:px-12 lg:py-[120px]" aria-labelledby="offer-title">
    <div v-reveal class="mx-auto max-w-[1040px]">
      <p class="eyebrow text-forest">Oferta</p>
      <h2 id="offer-title" class="section-title mt-4">Działamy <em>kompleksowo</em></h2>
      <p class="mt-8 max-w-[709px] leading-6 tracking-[-0.01em]">
        Oferujemy kompletną obsługę inwestycji terenów zielonych. Projektujemy nowoczesne ogrody przydomowe oraz rezydencjonalne. Stworzymy dla Ciebie projekt, zwizualizujemy go i wcielimy w życie.
      </p>
    </div>
    <div class="mx-auto mt-24 grid max-w-[1264px] gap-6 lg:grid-cols-3 lg:gap-16">
      <ServiceCard v-for="service in services" :key="service.title" v-reveal :service="service" />
    </div>
  </section>
</template>
