<script setup lang="ts">
import { useNearOnce } from '@/composables/useNearOnce';
import { componentMetadata } from '@/constants/Information';
import { ref } from 'vue';

const COVERS = [
  'Backgrounds/HoloMosaic',
  'Backgrounds/LightTunnel',
  'Animations/DitherVeil',
  'Backgrounds/LiquidChrome',
  'Components/MorphSlider'
];

const covers = COVERS.map((key, index) => {
  const { name, docsUrl, videoUrl } = componentMetadata[key];
  return {
    key,
    to: new URL(docsUrl).pathname,
    style: { '--n': index - 2, '--d': Math.abs(index - 2) },
    label: name.replace(/([a-z])([A-Z])/g, '$1 $2'),
    src: videoUrl.replace('.webm', '.webp')
  };
});

const root = ref<HTMLElement | null>(null);
const near = useNearOnce(root, '160px 0px');
</script>

<template>
  <div ref="root" class="ln-feat-covers">
    <RouterLink v-for="cover in covers" :key="cover.key" :to="cover.to" :style="cover.style" :aria-label="cover.label">
      <span><img v-if="near" :src="cover.src" alt="" decoding="async" /></span>
    </RouterLink>
  </div>
</template>
