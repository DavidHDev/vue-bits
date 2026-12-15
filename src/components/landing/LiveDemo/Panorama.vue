<script setup lang="ts">
import { useInView } from '@/composables/useInView';
import { usePreviewMediaAllowed } from '@/composables/usePreviewMediaAllowed';
import { componentMetadata } from '@/constants/Information';
import { ArrowUpRight } from 'lucide-vue-next';
import { ref, watch } from 'vue';
import ClipPreview from './ClipPreview.vue';

const props = defineProps<{ light: boolean; near: boolean }>();

const BY_NAME = new Map(Object.values(componentMetadata).map(item => [item.name, item]));

const ROWS = [
  {
    speed: -0.039,
    start: 0.41,
    names: ['AeroShards', 'FlexCarousel', 'HoloMosaic', 'LetterGlitch', 'CircularCarousel', 'EvilEye', 'MicroSlats']
  },
  {
    speed: 0.048,
    start: -0.1,
    names: ['ShapeWaves', 'FluxLines', 'SlicedWaves', 'TextPressure', 'DitherVeil', 'GradientASCII', 'HoloCard']
  },
  {
    speed: -0.038,
    start: -0.38,
    names: ['CRTWarp', 'GhostFibers', 'CrystalizedBall', 'LightTunnel', 'Orb', 'InfiniteSpiral', 'PatternWaves']
  },
  {
    speed: 0.044,
    start: 0.24,
    names: ['EchoText', 'PixelSwap', 'AccordionGallery', 'DepthText', 'AcidSquares', 'DepthCarousel', 'ElasticMesh']
  }
];

const CLIPS = ROWS.flatMap(({ names, speed, start }, row) =>
  names.map((key, index) => {
    const { name, docsUrl, videoUrl } = BY_NAME.get(key)!;
    const offset = index - Math.floor(names.length / 2) + start;
    const direction = Math.sign(speed);
    return {
      row,
      style: {
        '--row': row - (ROWS.length - 1) / 2,
        '--steps': names.length * direction,
        animationDuration: `${names.length / Math.abs(speed)}s`,
        animationDelay: `${-(names.length / 2 + offset * direction) / Math.abs(speed)}s`
      },
      label: name.replace(/([a-z0-9])([A-Z])/g, '$1 $2').replace(/([A-Z]+)([A-Z][a-z])/g, '$1 $2'),
      path: new URL(docsUrl).pathname,
      source: videoUrl.replace(/\.webm$/, '')
    };
  })
);

const panel = ref<HTMLElement | null>(null);
const visible = useInView(panel, '0px');
const playing = ref<number[]>([]);
const allowVideo = usePreviewMediaAllowed({ requirePointer: false });

watch(
  () => props.near,
  (near, _, onCleanup) => {
    const wall = panel.value;
    if (!near || !wall || typeof IntersectionObserver === 'undefined') return;
    const tiles = Array.from(wall.children) as HTMLElement[];
    const focus = new IntersectionObserver(
      entries => {
        for (const { target, intersectionRatio } of entries)
          (target as HTMLElement).tabIndex = intersectionRatio >= 0.5 ? 0 : -1;
      },
      { root: wall, threshold: 0.5 }
    );
    tiles.forEach(tile => focus.observe(tile));
    onCleanup(() => focus.disconnect());
  },
  { immediate: true, flush: 'post' }
);

watch(
  [() => props.near, allowVideo],
  ([near, allowed], _, onCleanup) => {
    const wall = panel.value;
    if (!near || !allowed || !wall || typeof IntersectionObserver === 'undefined') return;
    const lite = document.documentElement.hasAttribute('data-lite') || window.matchMedia('(pointer: coarse)').matches;
    const tiles = Array.from(wall.children);
    const centered = new Map<number, number>();
    const previews = new IntersectionObserver(
      entries => {
        for (const { target, isIntersecting } of entries) {
          const index = tiles.indexOf(target);
          const { row } = CLIPS[index];
          if (isIntersecting) centered.set(row, index);
          else if (centered.get(row) === index) centered.delete(row);
        }
        playing.value = Array.from(centered.values());
      },
      { rootMargin: '0px -48.5%' }
    );
    CLIPS.forEach(({ row }, index) => {
      if (row === 1 || (row === 2 && !lite)) previews.observe(tiles[index]);
    });
    onCleanup(() => previews.disconnect());
  },
  { immediate: true, flush: 'post' }
);

const assetFor = (source: string) => (props.light ? `${source}-light` : source);
</script>

<template>
  <div ref="panel" class="ln-demo-panorama" :data-running="visible || undefined">
    <template v-if="near">
      <RouterLink
        v-for="(clip, i) in CLIPS"
        :key="clip.path"
        class="ln-demo-tile"
        :style="clip.style"
        :to="clip.path"
        :aria-label="clip.label"
        draggable="false"
      >
        <img :src="`${assetFor(clip.source)}.webp`" loading="lazy" decoding="async" alt="" draggable="false" />
        <ClipPreview v-if="visible && allowVideo && playing.includes(i)" :asset="assetFor(clip.source)" />
        <span>
          {{ clip.label }}
          <ArrowUpRight :size="14" aria-hidden="true" />
        </span>
      </RouterLink>
    </template>
  </div>
</template>
