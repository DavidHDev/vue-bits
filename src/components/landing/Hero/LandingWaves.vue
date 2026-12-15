<script setup lang="ts">
import type { QualityStep } from '@/composables/useAdaptiveQuality';
import { computed, defineAsyncComponent, onBeforeUnmount, onMounted, ref, shallowRef, watch } from 'vue';
import './LandingWaves.css';

type Values = Record<string, unknown>;

const GradientWaves = defineAsyncComponent(() => import('@/content/Backgrounds/GradientWaves/GradientWaves.vue'));

const props = withDefaults(defineProps<{ values: Values; step: QualityStep; visible: boolean; animate?: boolean }>(), {
  animate: false
});

const mix = (a: unknown, b: unknown, t: number): unknown => {
  if (typeof b === 'number') return (a as number) + (b - (a as number)) * t;
  if (typeof b !== 'string' || b === a) return b;
  const from = parseInt(String(a).slice(1), 16);
  const to = parseInt(b.slice(1), 16);
  const channel = (shift: number) => Math.round(((from >> shift) & 255) * (1 - t) + ((to >> shift) & 255) * t);
  return `#${((channel(16) << 16) | (channel(8) << 8) | channel(0)).toString(16).padStart(6, '0')}`;
};

const root = ref<HTMLElement | null>(null);
const failed = ref(false);
const area = ref(900000);
const dpr = computed(() => Math.min(props.step.dpr, Math.sqrt(props.step.pixels / area.value)));
const frame = shallowRef<Values>(props.values);
let current: Values = props.values;

watch(
  () => [props.values, props.visible, props.animate] as const,
  ([values, visible, animate], _, onCleanup) => {
    const from = current;
    if (from === values) return;
    if (!animate || !visible) {
      current = values;
      frame.value = values;
      return;
    }

    const keys = Object.keys(values).filter(key => from[key] !== values[key]);
    const start = performance.now();
    let id = 0;
    const tick = (now: number) => {
      const t = Math.min(1, (now - start) / 900);
      const ease = 1 - (1 - t) ** 3;
      const next = t < 1 ? { ...values } : values;
      if (t < 1) {
        for (const key of keys) next[key] = mix(from[key], values[key], ease);
        id = requestAnimationFrame(tick);
      }
      current = next;
      frame.value = next;
    };
    id = requestAnimationFrame(tick);
    onCleanup(() => cancelAnimationFrame(id));
  }
);

const onLoss = () => {
  failed.value = true;
};
let observer: ResizeObserver | null = null;

onMounted(() => {
  const node = root.value;
  if (!node) return;
  observer = new ResizeObserver(([{ contentRect }]) => {
    if (contentRect.width && contentRect.height) area.value = contentRect.width * contentRect.height;
  });
  observer.observe(node);
  node.addEventListener('webglcontextlost', onLoss, true);
});

onBeforeUnmount(() => {
  observer?.disconnect();
  root.value?.removeEventListener('webglcontextlost', onLoss, true);
});
</script>

<template>
  <div
    ref="root"
    class="ln-waves"
    :data-fallback="failed || undefined"
    :style="{ '--horizon': String(values.horizonColor), '--wave': String(values.waveColor) }"
  >
    <GradientWaves
      v-if="!failed"
      v-bind="animate ? frame : values"
      :dpr="dpr"
      :quality="step.quality"
      :intro="true"
      :paused="!visible"
    />
  </div>
</template>
