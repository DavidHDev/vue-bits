<script setup lang="ts">
import CTA from '@/components/landing/CTA/CTA.vue';
import FAQ from '@/components/landing/FAQ/FAQ.vue';
import Features from '@/components/landing/Features/Features.vue';
import Footer from '@/components/landing/Footer/Footer.vue';
import HowItWorks from '@/components/landing/HowItWorks/HowItWorks.vue';
import LiveDemo from '@/components/landing/LiveDemo/LiveDemo.vue';
import ProSpotlight from '@/components/landing/ProSpotlight/ProSpotlight.vue';
import Tools from '@/components/landing/Tools/Tools.vue';
import { usePauseOffscreenAnimations } from '@/composables/usePauseOffscreenAnimations';
import { onMounted } from 'vue';

usePauseOffscreenAnimations();

onMounted(() => {
  const hash = window.location.hash;
  if (hash) document.getElementById(hash.slice(1))?.scrollIntoView();
});
</script>

<template>
  <Features />
  <LiveDemo />
  <HowItWorks />
  <ProSpotlight />
  <Tools />
  <FAQ />
  <Footer>
    <template #lead>
      <CTA />
    </template>
  </Footer>
</template>
