<script setup lang="ts">
import { ArrowRight } from 'lucide-vue-next';
import { onBeforeUnmount, onMounted, ref } from 'vue';
import { PRO_COUNTS } from '@/constants/Pro';
import { proComponentPreview, proLinkProps } from '@/utils/pro';
import ProMedia from './ProMedia.vue';
import './ProCardMobile.css';

const REVEAL_SCROLL_Y = 240;
const FEATURED = { slug: 'flow-gallery', name: 'Flow Gallery' };

const featured = { ...FEATURED, href: '', media: proComponentPreview(FEATURED.slug) };
const link = proLinkProps('/', 'mobile-bar');
const ctaLabel = 'Explore React Bits Pro';
const total = PRO_COUNTS.total.toLocaleString('en-US');
const visible = ref(false);

const update = () => {
  visible.value = window.scrollY >= REVEAL_SCROLL_Y;
};

onMounted(() => {
  update();
  window.addEventListener('scroll', update, { passive: true });
});

onBeforeUnmount(() => window.removeEventListener('scroll', update));
</script>

<template>
  <aside :class="['pro-mobile-shell', { 'is-visible': visible }]" :aria-hidden="!visible">
    <a v-bind="link" class="pro-mobile-bar" :tabindex="visible ? undefined : -1" :aria-label="ctaLabel">
      <span class="pro-mobile-bar-image" aria-hidden="true">
        <ProMedia :item="featured" class="pro-mobile-bar-media" />
      </span>
      <span class="pro-mobile-bar-text">
        <span class="pro-mobile-bar-label">{{ total }} items for humans and AI agents</span>
        <strong>{{ ctaLabel }}</strong>
      </span>
      <span class="pro-mobile-bar-cta">
        <ArrowRight :size="13" />
      </span>
    </a>
  </aside>
</template>
