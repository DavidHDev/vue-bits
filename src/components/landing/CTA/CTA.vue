<script setup lang="ts">
import { useAdaptiveQuality } from '@/composables/useAdaptiveQuality';
import { useInView } from '@/composables/useInView';
import { useNearOnce } from '@/composables/useNearOnce';
import { useReducedMotion } from '@/composables/useReducedMotion';
import { useColorModeValue } from '@/composables/useTheme';
import { TOTAL_COMPONENTS } from '@/constants/Categories';
import { LOOK, presetProps } from '../Hero/gradientLook';
import LandingWaves from '../Hero/LandingWaves.vue';
import { ArrowRight } from 'lucide-vue-next';
import { computed, ref } from 'vue';
import './CTA.css';

const prefersReducedMotion = useReducedMotion();
const light = useColorModeValue(true, false);
const cardRef = ref<HTMLElement | null>(null);
const near = useNearOnce(cardRef, '180px');
const visible = useInView(cardRef, '0px');
const step = useAdaptiveQuality(() => visible.value && !prefersReducedMotion.value);
const values = computed(() => ({
  ...(presetProps('silk', { light: light.value, defaults: LOOK }) as Record<string, unknown>),
  tilt: 58
}));
</script>

<template>
  <div ref="cardRef" class="ln-cta-card">
    <div v-if="near && !prefersReducedMotion" class="ln-cta-bg" aria-hidden="true">
      <LandingWaves :values="values" :step="step" :visible="visible" />
    </div>
    <h2 class="ln-cta-headline">Build something people remember.</h2>

    <p class="ln-cta-sub">
      Start with the free library: {{ TOTAL_COMPONENTS }} animated components for Vue, ready to copy into your project
      and make your own.
    </p>

    <div class="ln-cta-buttons">
      <RouterLink to="/get-started/index" class="ln-cta-btn ln-cta-btn--primary">
        Browse components
        <ArrowRight :size="15" />
      </RouterLink>
      <a
        href="https://github.com/DavidHDev/vue-bits"
        target="_blank"
        rel="noopener noreferrer"
        class="ln-cta-btn ln-cta-btn--secondary"
      >
        Star on GitHub
      </a>
    </div>
  </div>
</template>
