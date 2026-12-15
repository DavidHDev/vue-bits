<template>
  <section class="docs-section docs-intro">
    <div class="docs-page-header">
      <h1 class="docs-title">Introduction</h1>
      <CopyPageButton />
    </div>

    <p class="docs-lead">
      Vue Bits is a free, open source library of {{ TOTAL_COMPONENTS }} animated Vue components and backgrounds.
      Customize them in the browser, then add the source to your project.
    </p>

    <div class="docs-quickstart">
      <RouterLink v-for="step in QUICK_START_STEPS" :key="step.title" class="docs-quickstart-step" :to="step.path">
        <div class="docs-quickstart-well" aria-hidden="true">
          <div class="docs-qs-preview">
            <template v-if="step.visual === 'search'">
              <span class="docs-qs-field">
                <HugeiconsIcon :icon="Search01Icon" :size="14" />
                split
                <span class="docs-qs-caret" />
              </span>
              <span v-for="(name, index) in SEARCH_RESULTS" :key="name" class="docs-qs-result">
                <HugeiconsIcon :icon="TextFontIcon" :size="13" />
                {{ name }}
                <HugeiconsIcon v-if="index === 0" :icon="ArrowTurnBackwardIcon" :size="13" />
              </span>
            </template>
            <template v-else-if="step.visual === 'sliders'">
              <span
                v-for="slider in SLIDERS"
                :key="slider.label"
                class="docs-qs-slider"
                :style="{ '--fill': slider.fill }"
              >
                {{ slider.label }}
                <span>{{ slider.value }}</span>
              </span>
            </template>
            <span v-else class="docs-qs-cli">
              <span class="docs-qs-terminal">Terminal</span>
              <span class="docs-qs-command">
                <span class="docs-qs-install">
                  <span>$</span>
                  npx jsrepo@latest add
                  <br />
                  vue-bits.dev/r/SplitText
                </span>
                <span class="docs-qs-files">SplitText.vue</span>
                <span class="docs-qs-success">
                  <HugeiconsIcon :icon="Tick02Icon" :size="12" />
                  Installed
                </span>
              </span>
            </span>
          </div>
        </div>
        <div class="docs-quickstart-text">
          <h2>
            {{ step.title }}
            <HugeiconsIcon :icon="ArrowRight02Icon" :size="15" :stroke-width="1.8" aria-hidden="true" />
          </h2>
          <p>{{ step.description }}</p>
        </div>
      </RouterLink>
    </div>

    <h2 class="docs-section-title">What's inside</h2>

    <p class="docs-paragraph">Browse all {{ TOTAL_COMPONENTS }} components across {{ LIBRARY.length }} categories.</p>

    <div class="docs-intro-cats">
      <RouterLink v-for="category in LIBRARY" :key="category.name" :to="category.path" class="docs-intro-cat">
        <span class="docs-intro-cat-icon" aria-hidden="true">
          <HugeiconsIcon :icon="category.icon" :size="22" :stroke-width="1.6" />
        </span>
        <div class="docs-intro-cat-text">
          <h3>
            {{ category.name }}
            <span class="docs-intro-count">{{ category.count }}</span>
          </h3>
          <p>{{ category.description }}</p>
        </div>
        <HugeiconsIcon class="docs-intro-arrow" :icon="ArrowUpRight01Icon" :size="16" :stroke-width="1.8" />
      </RouterLink>
    </div>

    <h2 class="docs-section-title">One file per component</h2>

    <p class="docs-paragraph">
      Each component is a single Vue file written in TypeScript, with its styles alongside it. There is one version to
      reach for, and it drops straight into any Vue 3 or Nuxt project.
    </p>

    <div class="docs-intro-setup">
      <CommandList :items="SETUP_COMMANDS" />
    </div>

    <p class="docs-intro-after">
      The
      <RouterLink class="docs-inline-link" to="/get-started/installation">installation guide</RouterLink>
      also covers the shadcn CLI and copying the source file.
    </p>

    <h2 class="docs-section-title">Working with AI</h2>

    <ul class="docs-intro-ai">
      <li>
        <HugeiconsIcon :icon="AiChat02Icon" :size="19" aria-hidden="true" />
        <div>
          <strong>Copy for AI</strong>
          {{ ' ' }}
          <p>Copy code or an install command, or open a prompt in ChatGPT, Claude or v0.</p>
        </div>
      </li>
      <li>
        <HugeiconsIcon :icon="Copy01Icon" :size="19" aria-hidden="true" />
        <div>
          <strong>Copy as Markdown</strong>
          {{ ' ' }}
          <p>Copy any docs page, including its code examples, into a chat.</p>
        </div>
      </li>
      <li>
        <HugeiconsIcon :icon="McpServerIcon" :size="19" aria-hidden="true" />
        <div>
          <RouterLink to="/get-started/mcp">
            Set up MCP
            <HugeiconsIcon :icon="ArrowRight02Icon" :size="15" aria-hidden="true" />
          </RouterLink>
          {{ ' ' }}
          <p>Let your agent find and install components through the shadcn MCP server.</p>
        </div>
      </li>
    </ul>

    <h2 class="docs-section-title">Free tools</h2>

    <p class="docs-paragraph">Five browser tools, free to use.</p>

    <div class="docs-intro-cats">
      <a v-for="tool in TOOLS" :key="tool.id" v-bind="tool.link" class="docs-intro-cat">
        <span class="docs-intro-cat-icon" aria-hidden="true">
          <HugeiconsIcon :icon="tool.icon" :size="22" :stroke-width="1.6" />
        </span>
        <div class="docs-intro-cat-text">
          <h3>{{ tool.label }}</h3>
          <p>{{ tool.blurb }}</p>
        </div>
        <HugeiconsIcon class="docs-intro-arrow" :icon="ArrowUpRight01Icon" :size="16" :stroke-width="1.8" />
      </a>
    </div>

    <h2 class="docs-section-title">Principles</h2>

    <p class="docs-paragraph">
      Vue Bits exists to make expressive interfaces easy to build, and free. Four ideas shape every component:
    </p>

    <div class="docs-intro-principles">
      <div v-for="principle in PRINCIPLES" :key="principle.title" class="docs-intro-principle">
        <h3>{{ principle.title }}</h3>
        <p>{{ principle.text }}</p>
      </div>
    </div>

    <h2 class="docs-section-title">Use motion with care</h2>

    <ul class="docs-list docs-intro-list">
      <li class="docs-list-item">
        <strong>Two or three per page.</strong>
        Effects compete for attention and for the GPU, so save them for the moments that matter.
      </li>
      <li class="docs-list-item">
        <strong>Plan for mobile.</strong>
        Swap heavy effects for lighter versions or static images on small screens.
      </li>
      <li class="docs-list-item">
        <strong>Test on real devices.</strong>
        Your machine is likely faster than your users', so check low-end phones and laptops before you ship.
      </li>
    </ul>

    <h2 class="docs-section-title">License</h2>

    <p class="docs-paragraph" v-html="LICENSE_HTML" />

    <h2 class="docs-section-title">Keep exploring</h2>

    <ul class="docs-list docs-intro-list">
      <li class="docs-list-item">
        <strong>What's new.</strong>
        The
        <RouterLink class="docs-inline-link" to="/get-started/changelog">changelog</RouterLink>
        lists every new component and update by month.
      </li>
      <li class="docs-list-item" v-html="PORTS_HTML" />
      <li class="docs-list-item">
        <strong>The whole product.</strong>
        {{ ' ' }}
        <a class="docs-inline-link" v-bind="PRO_LINK">React Bits Pro</a>
        adds animated React components, marketing blocks, App UI, Next.js and Astro templates, and the Agent Kit. You
        can browse and install components from your editor through the Pro MCP server.
      </li>
    </ul>

    <DocsButtonBar :next="{ label: 'Installation', route: '/get-started/installation' }" />
  </section>
</template>

<script setup lang="ts">
import {
  AiChat02Icon,
  ArrowRight02Icon,
  ArrowTurnBackwardIcon,
  ArrowUpRight01Icon,
  Copy01Icon,
  Image01Icon,
  McpServerIcon,
  Motion01Icon,
  Image02Icon,
  MousePointerClickIcon,
  PaintBoardIcon,
  PuzzleIcon,
  Search01Icon,
  Shapes01Icon,
  TextFontIcon,
  Tick02Icon,
  Video01Icon,
  VolumeHighIcon
} from '@hugeicons/core-free-icons';
import { HugeiconsIcon } from '@hugeicons/vue';
import { onMounted } from 'vue';
import { registryUrl } from '@/constants/cli';
import { CATEGORIES, TOTAL_COMPONENTS } from '@/constants/Categories';
import { proLinkProps, toolsLinkProps } from '@/utils/pro';
import CommandList, { type CommandItem } from './CommandList.vue';
import CopyPageButton from './CopyPageButton.vue';
import DocsButtonBar from './DocsButtonBar.vue';

const TOOLS = [
  {
    id: 'background-studio',
    label: 'Background Studio',
    icon: PaintBoardIcon,
    blurb:
      'Start from a preset, tune any animated background live, then export the code, a 4K image or a looping video.'
  },
  {
    id: 'center-stage',
    label: 'Center Stage',
    icon: Video01Icon,
    blurb:
      'Put a screenshot or recording on lifelike devices with depth and shadows. Perfect for launch videos or demos.'
  },
  {
    id: 'shape-magic',
    label: 'Shape Magic',
    icon: Shapes01Icon,
    blurb: 'Design a logo mark or style your own logo with 3D materials. Export SVG, PNG, favicons, video or React.'
  },
  {
    id: 'texture-lab',
    label: 'Texture Lab',
    icon: Image02Icon,
    blurb: 'Run photos, videos or your camera through 160 styles and 75+ effects, then export images, videos or GIFs.'
  },
  {
    id: 'sound-lab',
    label: 'Sound Lab',
    icon: VolumeHighIcon,
    blurb:
      'Tune polished interface and video sounds live, then install one with a single command or download WAV, MP3 or OGG.'
  }
].map(tool => ({ ...tool, link: toolsLinkProps(`/tools/${tool.id}`, 'docs-intro') }));

const SLIDERS = [
  { label: 'Delay', value: '40ms', fill: '34%' },
  { label: 'Duration', value: '0.6s', fill: '64%' },
  { label: 'Threshold', value: '0.1', fill: '22%' }
];

const SEARCH_RESULTS = ['Split Text', 'Split Flap Text'];

const QUICK_START_STEPS = [
  {
    title: 'Browse components',
    path: '/get-started/index',
    description: 'Find an effect by name or explore a category.',
    visual: 'search'
  },
  {
    title: 'Try Split Text',
    path: '/text-animations/split-text',
    description: 'Adjust the timing and see each change live.',
    visual: 'sliders'
  },
  {
    title: 'Installation guide',
    path: '/get-started/installation',
    description: 'Add it with one command or copy the source.',
    visual: 'cli'
  }
];

const CATEGORY_DETAILS: Record<string, { icon: typeof TextFontIcon; description: string }> = {
  'Text Animations': {
    icon: TextFontIcon,
    description: 'Split, scramble, blur and morph text, from headlines to scroll-driven reveals.'
  },
  Animations: {
    icon: Motion01Icon,
    description: 'Cursor effects, hover interactions and reveals that wrap around any element.'
  },
  Components: {
    icon: PuzzleIcon,
    description: 'Carousels, galleries, cards, menus and docks with the motion built in.'
  },
  Micro: {
    icon: MousePointerClickIcon,
    description: 'Small interactive pieces like toggles, sliders, buttons and loaders.'
  },
  Backgrounds: {
    icon: Image01Icon,
    description: 'Shader and canvas backgrounds for heroes and full pages, most with presets.'
  }
};

const LIBRARY = CATEGORIES.filter(category => CATEGORY_DETAILS[category.name]).map(category => ({
  name: category.name,
  path: `/c/${category.name.replace(/\s+/g, '-').toLowerCase()}`,
  count: category.subcategories.length,
  ...CATEGORY_DETAILS[category.name]
}));

const PRINCIPLES = [
  {
    title: 'You own the code',
    text: 'Components land in your project as source files, not an import, so you can change anything.'
  },
  {
    title: 'Props first',
    text: 'The details you would want to adjust are exposed as props, so most tweaks need no code edits.'
  },
  {
    title: 'Nothing to depend on',
    text: 'Vue Bits is not an npm package. Install only what you use; each component lists its own dependencies.'
  },
  {
    title: 'One clean stack',
    text: 'Vue 3 single-file components written in TypeScript, ready for any Vue or Nuxt app.'
  }
];

const SETUP_COMMANDS: CommandItem[] = [
  {
    key: 'jsrepo',
    label: 'Install Split Text with jsrepo',
    command: 'npx jsrepo add',
    target: registryUrl('split-text')
  }
];

const LICENSE_HTML =
  "Vue Bits is free for personal and commercial work under the MIT + Commons Clause license. Use the components in any app, website or product, client work included. What you can't do is sell, sublicense or redistribute the components themselves, on their own, in a bundle or as a port. " +
  '<a class="docs-inline-link" href="https://github.com/DavidHDev/vue-bits/blob/main/LICENSE.md" target="_blank" rel="noopener noreferrer">Read the license</a>';

const PORTS_HTML =
  '<strong>React, Svelte and Solid.</strong> The original library lives at ' +
  '<a class="docs-inline-link" href="https://reactbits.dev/" target="_blank" rel="noopener noreferrer">React Bits</a>, ' +
  'with official ports at ' +
  '<a class="docs-inline-link" href="https://sveltebits.xyz/" target="_blank" rel="noopener noreferrer">Svelte Bits</a> and ' +
  '<a class="docs-inline-link" href="https://solid-bits.dev/" target="_blank" rel="noopener noreferrer">Solid Bits</a>.';

const PRO_LINK = proLinkProps('/', 'docs-intro');

onMounted(() => window.scrollTo(0, 0));
</script>
