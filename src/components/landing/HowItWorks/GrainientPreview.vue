<script setup lang="ts">
import { useNearOnce } from '@/composables/useNearOnce';
import { useReducedMotion } from '@/composables/useReducedMotion';
import type { PRESETS } from '@/demo/Backgrounds/presets/Grainient';
import { defineAsyncComponent, ref } from 'vue';

const Grainient = defineAsyncComponent(() => import('@/content/Backgrounds/Grainient/Grainient.vue'));

defineProps<{ settings: (typeof PRESETS)[string] }>();

const root = ref<HTMLElement | null>(null);
const near = useNearOnce(root, '240px 0px');
const reduced = useReducedMotion();
const lite = document.documentElement.hasAttribute('data-lite');
const dpr = lite ? 0.8 : Math.min(window.devicePixelRatio || 1, 1.15);
</script>

<template>
  <div
    ref="root"
    class="ln-how-preview"
    role="img"
    aria-label="Grainient background preview"
    :style="{ background: 'linear-gradient(45deg,' + settings.colors.join(',') + ')' }"
  >
    <Grainient v-if="near && !reduced" v-bind="settings" :intro="false" :dpr="dpr" />
  </div>
</template>
