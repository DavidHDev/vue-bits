<script setup lang="ts">
import { TOTAL_COMPONENTS } from '@/constants/Categories';
import { toolsUrl } from '@/utils/pro';
import { ArrowRight, ArrowUpRight } from 'lucide-vue-next';
import type { Component } from 'vue';
import Collection from './Collection.vue';
import Community from './Community.vue';
import Connections from './Connections.vue';
import Discover from './Discover.vue';
import Editors from './Editors.vue';
import Stack from './Stack.vue';
import './Features.css';

const GITHUB_URL = 'https://github.com/DavidHDev/vue-bits';

type Feature = { title: string; body: string; size: number; visual: Component; to?: string; href?: string };

const FEATURES: Feature[] = [
  {
    title: TOTAL_COMPONENTS + ' components',
    body: 'Explore text animations, galleries, menus and interactive backgrounds.',
    size: 5,
    visual: Collection,
    to: '/get-started/index'
  },
  {
    title: 'Visual editors',
    body: 'Make graphics, mockups and sounds in your browser on reactbits.dev.',
    size: 3,
    visual: Editors,
    href: toolsUrl('/tools', 'landing-features')
  },
  {
    title: 'Organized by category',
    body: 'Browse by category or search by name, effect or interaction.',
    size: 4,
    visual: Discover,
    to: '/get-started/index'
  },
  {
    title: 'Vue 3 + TypeScript',
    body: 'Every component is a typed single-file component. Install it with shadcn or jsrepo.',
    size: 4,
    visual: Stack,
    to: '/get-started/installation'
  },
  {
    title: 'Use your coding agent',
    body: 'Connect your editor to the registry or copy a prompt with your exact settings.',
    size: 5,
    visual: Connections,
    to: '/get-started/mcp'
  },
  {
    title: 'Open source',
    body: 'Read the source, report a bug or contribute on GitHub.',
    size: 3,
    visual: Community,
    href: GITHUB_URL
  }
];
</script>

<template>
  <section class="ln-features-section" aria-labelledby="features-title">
    <div class="ln-features-inner">
      <header class="ln-section-heading">
        <h2 id="features-title" class="ln-features-title">What's inside</h2>
        <p>Every component comes with an interactive preview, editable source and installation instructions.</p>
      </header>
      <div class="ln-features-grid">
        <article
          v-for="feature in FEATURES"
          :key="feature.title"
          class="ln-features-card"
          :style="{ '--cols': feature.size }"
        >
          <div class="ln-features-art">
            <component :is="feature.visual" />
          </div>
          <div class="ln-features-caption">
            <h3>
              <a v-if="feature.href" :href="feature.href" target="_blank" rel="noopener noreferrer">
                {{ feature.title }}
                <ArrowUpRight :size="17" aria-hidden="true" />
              </a>
              <RouterLink v-else :to="feature.to!">
                {{ feature.title }}
                <ArrowRight :size="16" aria-hidden="true" />
              </RouterLink>
            </h3>
            <p>{{ feature.body }}</p>
          </div>
        </article>
      </div>
    </div>
  </section>
</template>
