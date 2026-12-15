<script setup lang="ts">
import { useNearOnce } from '@/composables/useNearOnce';
import { componentMetadata } from '@/constants/Information';
import { Boxes, Layers, MousePointerClick, Sparkles, Type } from 'lucide-vue-next';
import { ref, type Component } from 'vue';

const COLLECTIONS: [string, string, Component, string[]][] = [
  ['Text Animations', 'text-animations', Type, ['TextPressure', 'EchoText', 'DepthText']],
  ['Animations', 'animations', Sparkles, ['DitherVeil', 'CrystalizedBall', 'MetaBalls']],
  ['Backgrounds', 'backgrounds', Layers, ['HoloMosaic', 'GradientWaves', 'LightTunnel']],
  ['Components', 'components', Boxes, ['FlexCarousel', 'CircularCarousel', 'MorphSlider']],
  ['Micro', 'micro', MousePointerClick, ['PulseHeart', 'SquishSwitch', 'TearTicket']]
];

const collections = COLLECTIONS.map(([name, slug, icon, samples]) => ({
  name,
  slug,
  icon,
  samples: samples.map(sample => ({
    key: sample,
    src: componentMetadata[name.replace(' ', '') + '/' + sample].videoUrl.replace('.webm', '.webp')
  }))
}));

const root = ref<HTMLElement | null>(null);
const near = useNearOnce(root, '320px 0px');
</script>

<template>
  <nav ref="root" class="ln-feat-collections" aria-label="Component categories">
    <RouterLink v-for="item in collections" :key="item.slug" :to="'/c/' + item.slug">
      <component :is="item.icon" :size="16" :stroke-width="1.6" aria-hidden="true" />
      {{ item.name }}
      <span>
        <template v-if="near">
          <img v-for="sample in item.samples" :key="sample.key" :src="sample.src" alt="" decoding="async" />
        </template>
      </span>
    </RouterLink>
  </nav>
</template>
