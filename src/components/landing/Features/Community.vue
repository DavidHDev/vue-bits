<script setup lang="ts">
import { formatStars, useStars } from '@/composables/useStars';
import { Star } from 'lucide-vue-next';
import { computed } from 'vue';

const count = useStars();
const stars = computed(() => formatStars(count.value));
</script>

<template>
  <div class="ln-feat-sky" aria-hidden="true">
    <div class="ln-feat-starfield" />
    <span>
      <Star :size="15" :stroke-width="1.6" />
      GitHub Stars
    </span>
    <strong>{{ stars }}</strong>
    <div class="ln-feat-horizon" />
  </div>
</template>
