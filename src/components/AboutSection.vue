<script setup lang="ts">
import { assets } from '../data/pageContent';
</script>

<template>
  <section id="firma" class="grid overflow-hidden bg-forest text-mist lg:grid-cols-[0.92fr_1fr]" aria-labelledby="about-title">
    <img class="h-[420px] w-full object-cover lg:-ml-20 lg:h-[720px] lg:w-[calc(100%+5rem)]" :src="assets.about" alt="Nowoczesny ogród przy domu" />
    <div v-reveal class="flex items-center px-6 py-20 sm:px-12 lg:pl-24">
      <div class="max-w-[500px]">
        <p class="eyebrow">O firmie</p>
        <h2 id="about-title" class="section-title mt-4 text-mist">Tworzymy<br />z <em>pasją</em></h2>
        <p class="mt-10 leading-6 tracking-[-0.01em]">
          Każdy projekt to nowe wyzwanie. Dlatego nasz zespół tworzą wykwalifikowani projektanci oraz architekci, których zadaniem jest rozpoznanie i realizacja potrzeb każdego Klienta.
        </p>
        <a class="btn btn-light mt-[72px]" href="#kontakt">Poznaj nas bliżej <span aria-hidden="true">→</span></a>
      </div>
    </div>
  </section>
</template>
