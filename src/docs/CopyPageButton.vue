<template>
  <div ref="rootRef" class="docs-page-actions docs-track">
    <button
      type="button"
      class="docs-page-action docs-page-action-primary"
      aria-label="Copy this page as Markdown"
      @click="handleCopy"
    >
      <span :aria-hidden="copied">
        <HugeiconsIcon :icon="Copy01Icon" :size="15" :stroke-width="1.7" aria-hidden="true" />
        <span>Copy as Markdown</span>
      </span>
      <span v-if="copied">
        <HugeiconsIcon :icon="Tick02Icon" :size="15" :stroke-width="1.8" aria-hidden="true" />
        <span>Copied</span>
      </span>
    </button>

    <DocsMenu
      placement="bottom-end"
      :gutter="11"
      :shift="-3"
      min-width="192px"
      :z-index="1500"
      content-class="docs-choice-menu"
    >
      <template #trigger>
        <button type="button" class="docs-page-action docs-page-action-more" aria-label="More AI actions">
          <HugeiconsIcon :icon="ArrowDown01Icon" :size="14" :stroke-width="1.8" aria-hidden="true" />
        </button>
      </template>
      <DocsMenuItem v-for="item in AI_ITEMS" :key="item.key" @select="handleOpen(item.key)">
        <span class="docs-menu-icon">
          <component :is="item.icon" :size="15" aria-hidden="true" />
        </span>
        {{ item.label }}
        <span class="docs-menu-trail">
          <HugeiconsIcon :icon="ArrowUpRight01Icon" :size="14" :stroke-width="1.8" aria-hidden="true" />
        </span>
      </DocsMenuItem>
    </DocsMenu>
  </div>
</template>

<script setup lang="ts">
import { toast } from 'vue-sonner';
import { onBeforeUnmount, ref } from 'vue';
import { HugeiconsIcon } from '@hugeicons/vue';
import { ArrowDown01Icon, ArrowUpRight01Icon, Copy01Icon, Tick02Icon } from '@hugeicons/core-free-icons';
import { SiOpenai } from 'vue-icons-plus/si';
import DocsMenu from '@/components/common/DocsMenu.vue';
import DocsMenuItem from '@/components/common/DocsMenuItem.vue';
import { SiClaude } from '@/components/common/aiIcons';
import { copyText, openInAI, sectionToMarkdown, type AiProvider } from './aiExport';

const RESET_MS = 2000;

const AI_ITEMS: { key: AiProvider; label: string; icon: unknown }[] = [
  { key: 'chatgpt', label: 'Open in ChatGPT', icon: SiOpenai },
  { key: 'claude', label: 'Open in Claude', icon: SiClaude }
];

const rootRef = ref<HTMLElement | null>(null);
const copied = ref(false);
let timer: ReturnType<typeof setTimeout> | undefined;

const getMarkdown = () => sectionToMarkdown(rootRef.value?.closest('.docs-section') ?? null);

async function handleCopy() {
  const markdown = getMarkdown();
  if (!markdown) return;

  if (await copyText(markdown)) {
    copied.value = true;
    toast.success('Page copied as Markdown');
    clearTimeout(timer);
    timer = setTimeout(() => (copied.value = false), RESET_MS);
  } else {
    toast.error('Could not copy to clipboard');
  }
}

function handleOpen(provider: AiProvider) {
  const markdown = getMarkdown();
  if (!markdown) return;
  openInAI(provider, `Read the Vue Bits documentation below, then help me apply it.\n\n${markdown}`);
}

onBeforeUnmount(() => clearTimeout(timer));
</script>
