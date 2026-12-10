import code from '@/content/Animations/NeonLogo/NeonLogo.vue?raw';
import { createCodeObject } from '@/types/code';

export const neonLogo = createCodeObject(code, 'Animations/NeonLogo', {
  dependencies: '',
  usage: `<template>
  <div style="width: 100%; height: 600px; position: relative">
    <NeonLogo
      text="Miami"
      :colors="['#e6ffe9', '#a0ffbc', '#7cff67', '#c4ffd2', '#66c2a4', '#42b883', '#15803d', '#06210f']"
      base-color="#42b883"
      :heat="0.5"
      :radius="1.5"
      :softness="0.25"
      :swell="0.1"
      idle="drift"
      :speed="2"
      :ignite-on-click="true"
    />
  </div>
</template>

<script setup lang="ts">
import NeonLogo from './NeonLogo.vue';
</script>`
});
