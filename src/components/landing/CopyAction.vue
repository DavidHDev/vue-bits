<template>
  <button type="button" :aria-label="feedback || label" aria-live="polite" @click="copy">
    <slot />
    <component :is="icon" aria-hidden="true" :size="size" :stroke-width="1.75" />
  </button>
</template>

<script setup lang="ts">
import { computed, onBeforeUnmount, ref } from 'vue';
import { Check, Copy, X } from 'lucide-vue-next';
import { copyText } from '@/utils/aiExport';

const props = withDefaults(defineProps<{ text: string; label: string; size?: number }>(), { size: 14 });

const feedback = ref('');
let timer = 0;

onBeforeUnmount(() => window.clearTimeout(timer));

const copy = async () => {
  const success = await copyText(props.text);
  window.clearTimeout(timer);
  feedback.value = success ? 'Copied' : 'Copy failed';
  timer = window.setTimeout(() => {
    feedback.value = '';
  }, 1600);
};

const icon = computed(() => (!feedback.value ? Copy : feedback.value === 'Copied' ? Check : X));
</script>
