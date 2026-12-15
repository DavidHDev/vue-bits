<script setup lang="ts">
import { useNearOnce } from '@/composables/useNearOnce';
import { useColorMode } from '@/composables/useTheme';
import { TOTAL_COMPONENTS } from '@/constants/Categories';
import { ArrowRight } from 'lucide-vue-next';
import { ref } from 'vue';
import Panorama from './Panorama.vue';
import './LiveDemo.css';

const { isLight } = useColorMode();
const sectionRef = ref<HTMLElement | null>(null);
const near = useNearOnce(sectionRef, '480px 0px');
</script>

<template>
  <section ref="sectionRef" class="ln-demo-section" aria-labelledby="ln-demo-title">
    <header class="ln-section-heading ln-demo-heading">
      <h2 id="ln-demo-title" class="ln-demo-title">See them in action</h2>
      <RouterLink to="/get-started/index">
        Browse all {{ TOTAL_COMPONENTS }} components
        <ArrowRight :size="15" aria-hidden="true" />
      </RouterLink>
    </header>
    <Panorama :near="near" :light="isLight" />
  </section>
</template>
