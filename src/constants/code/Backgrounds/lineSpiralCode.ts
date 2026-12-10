import code from '@/content/Backgrounds/LineSpiral/LineSpiral.vue?raw';
import { createCodeObject } from '@/types/code';

export const lineSpiral = createCodeObject(code, 'Backgrounds/LineSpiral', {
  dependencies: '',
  usage: `<template>
  <div style="width: 100%; height: 600px; position: relative">
    <LineSpiral
      :colors="['#f2fff5', '#7cff67', '#42b883']"
      :lines="5"
      :layers="3"
      :twist="1"
      :speed="1"
      :spin="0.2"
      :streaks="0.6"
      :glow="0.6"
      :mouse-interaction="true"
      :click-burst="true"
    />
  </div>
</template>

<script setup lang="ts">
import LineSpiral from './LineSpiral.vue';
</script>`
});
