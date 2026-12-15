<script setup lang="ts">
import { ArrowRight02Icon } from '@hugeicons/core-free-icons';
import { HugeiconsIcon } from '@hugeicons/vue';
import { TOTAL_COMPONENTS } from '@/constants/Categories';
import { h } from 'vue';
import HeroChip from './HeroChip.vue';

const GITHUB_URL = 'https://github.com/DavidHDev/vue-bits';

const detail = (text: string) => h('span', { class: 'lh-lede-detail' }, text);

const Lede = () =>
  h('p', { class: 'lh-lede' }, [
    h('span', ['Customize ', h('strong', `${TOTAL_COMPONENTS} free Vue components`), detail(' in your browser'), '.']),
    ' ',
    h('span', ['Copy the code or let ', detail('your '), 'AI', detail(' agent'), ' install them.'])
  ]);
</script>

<template>
  <header class="lh-top">
    <HeroChip />
    <h1 class="lh-title">
      Animated Vue components
      <br />
      for memorable websites.
    </h1>
    <Lede />
    <div class="lh-actions">
      <RouterLink to="/get-started/index" class="lh-btn lh-btn--primary">
        Browse components
        <HugeiconsIcon :icon="ArrowRight02Icon" :size="17" :stroke-width="1.8" />
      </RouterLink>
      <a :href="GITHUB_URL" target="_blank" rel="noopener noreferrer" class="lh-btn lh-btn--ghost">Star on GitHub</a>
    </div>
    <div class="lh-audience" />
  </header>
</template>
