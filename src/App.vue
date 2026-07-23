<script setup lang="ts">
import AboutSection from './components/AboutSection.vue';
import AppFooter from './components/AppFooter.vue';
import AppHeader from './components/AppHeader.vue';
import ContactSection from './components/ContactSection.vue';
import HeroSection from './components/HeroSection.vue';
import OfferSection from './components/OfferSection.vue';
import ProjectsSection from './components/ProjectsSection.vue';
</script>

<template>
  <AppHeader />
  <main id="main-content">
    <HeroSection />
    <OfferSection />
    <AboutSection />
    <ProjectsSection />
    <ContactSection />
  </main>
  <AppFooter />
</template>
