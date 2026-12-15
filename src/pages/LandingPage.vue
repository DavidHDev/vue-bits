<template>
  <section class="landing-wrapper">
    <Navbar />
    <Hero />
    <LandingSections />
  </section>
</template>

<script setup lang="ts">
import Hero from '@/components/landing/Hero/Hero.vue';
import Navbar from '@/components/landing/Navbar/Navbar.vue';
import { defineAsyncComponent, onMounted } from 'vue';

const LandingSections = defineAsyncComponent(async () => {
  if (!window.location.hash && window.requestIdleCallback) {
    await new Promise(resolve => window.requestIdleCallback(resolve, { timeout: 200 }));
  }
  return import('@/components/landing/LandingSections.vue');
});

onMounted(() => {
  const hash = window.location.hash;
  const target = hash ? document.getElementById(hash.slice(1)) : null;
  if (target) {
    target.scrollIntoView();
    return;
  }
  window.scrollTo(0, 0);
});
</script>
