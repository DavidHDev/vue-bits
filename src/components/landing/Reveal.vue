<template>
  <div ref="root" :data-reveal="entered ? 'visible' : 'waiting'">
    <slot />
  </div>
</template>

<script setup lang="ts">
import { ref } from 'vue';
import { useNearOnce } from '@/composables/useNearOnce';

const root = ref<HTMLElement | null>(null);
const entered = useNearOnce(root, '0px 0px -48px');
</script>
