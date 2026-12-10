import code from '@/content/Backgrounds/Heatwave/Heatwave.vue?raw';
import { createCodeObject } from '@/types/code';

export const heatwave = createCodeObject(code, 'Backgrounds/Heatwave', {
  dependencies: '',
  usage: `<template>
  <div style="width: 100%; height: 600px; position: relative">
    <Heatwave
      :colors="['#0f4a32', '#42b883', '#1f9d45', '#c4ffd2', '#7cff67']"
      source="bottom"
      :spacing="1"
      :spread="1"
      :heat="1"
      :speed="1"
      :mouse-interaction="true"
      :click-wave="true"
    />
  </div>
</template>

<script setup lang="ts">
import Heatwave from './Heatwave.vue';
</script>`
});
