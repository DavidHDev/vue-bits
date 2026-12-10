import code from '@/content/Backgrounds/NeonGlyphs/NeonGlyphs.vue?raw';
import { createCodeObject } from '@/types/code';

export const neonGlyphs = createCodeObject(code, 'Backgrounds/NeonGlyphs', {
  dependencies: '',
  usage: `<template>
  <div style="width: 100%; height: 600px; position: relative">
    <NeonGlyphs
      :colors="['#c4ffd2', '#7cff67', '#66c2a4', '#42b883', '#1f9d45']"
      :cell-size="16"
      :depth="12"
      :tilt="25"
      :turn="0"
      :perspective="60"
      :sway="0.5"
      :density="0.1"
      :speed="0.15"
      :trails="0.25"
      :glow="0.75"
      :scramble="0.5"
      :fade="0.75"
      :aberration="0.5"
      :mouse-interaction="true"
      :burst-on-click="true"
    />
  </div>
</template>

<script setup lang="ts">
import NeonGlyphs from './NeonGlyphs.vue';
</script>`
});
