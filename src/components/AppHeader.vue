<script setup lang="ts">
import { nextTick, ref } from 'vue';

const searchInput = ref<HTMLInputElement | null>(null);
const searchOpen = ref(false);
const offerOpen = ref(false);
const query = ref('');

const openSearch = async () => {
  searchOpen.value = true;
  await nextTick();
  searchInput.value?.focus();
};

const closeSearch = () => {
  searchOpen.value = false;
  query.value = '';
};
</script>

<template>
  <a class="skip-link" href="#main-content">Przejdź do treści</a>
  <header class="sticky top-0 z-50 bg-white/92 backdrop-blur">
    <nav class="mx-auto flex h-[72px] max-w-[1262px] items-center justify-between px-6" aria-label="Główna nawigacja">
      <a class="font-display text-[15px] font-medium tracking-[-0.03em]" href="#">giarddesign</a>
      <div class="hidden items-center gap-12 text-sm tracking-[-0.01em] text-ink md:flex">
        <div class="relative" @keyup.esc="offerOpen = false">
          <button class="inline-flex items-center gap-1.5 py-6" type="button" aria-haspopup="true" :aria-expanded="offerOpen" aria-controls="offer-menu" @click="offerOpen = !offerOpen">
            Oferta <span aria-hidden="true" class="text-xs transition" :class="{ 'rotate-180': offerOpen }">⌄</span>
          </button>
          <Transition name="dropdown">
            <div v-show="offerOpen" id="offer-menu" class="absolute left-0 top-full w-52 rounded bg-white p-3 shadow-soft">
              <a class="dropdown-link" href="#oferta" @click="offerOpen = false">Projekty</a>
              <a class="dropdown-link" href="#oferta" @click="offerOpen = false">Wizualizacje</a>
              <a class="dropdown-link" href="#realizacje" @click="offerOpen = false">Realizacje</a>
            </div>
          </Transition>
        </div>
        <a href="#firma">O firmie</a>
        <a href="#realizacje">Realizacje</a>
        <a href="#kontakt">Kontakt</a>
        <button aria-label="Szukaj" class="grid size-6 place-items-center rounded-full transition hover:bg-mist" type="button" @click="openSearch">
          <span class="search-icon"></span>
        </button>
      </div>
    </nav>
    <Teleport to="body">
      <Transition name="modal">
        <div v-if="searchOpen" class="fixed inset-0 z-[60] bg-ink/50 px-6 pt-24 backdrop-blur-sm" role="dialog" aria-modal="true" aria-labelledby="search-title" @click.self="closeSearch" @keyup.esc="closeSearch">
          <form class="mx-auto flex max-w-2xl items-center gap-3 rounded bg-white p-3 shadow-soft" role="search" @submit.prevent>
            <label id="search-title" class="sr-only" for="site-search">Wyszukiwarka</label>
            <input id="site-search" ref="searchInput" v-model="query" class="min-h-12 flex-1 rounded border border-ink/10 px-4 outline-none focus:border-forest" type="search" placeholder="Czego szukasz?" />
            <button class="btn btn-primary min-h-12" type="submit">Szukaj</button>
            <button class="grid size-12 place-items-center rounded-full text-xl hover:bg-mist" type="button" aria-label="Zamknij wyszukiwarkę" @click="closeSearch">×</button>
          </form>
          <p v-if="query" class="mx-auto mt-4 max-w-2xl rounded bg-white px-4 py-3 text-sm text-ink/70">W projekcie demo wyszukiwarka jest warstwą UI. Szukasz: "{{ query }}".</p>
        </div>
      </Transition>
    </Teleport>
  </header>
</template>
