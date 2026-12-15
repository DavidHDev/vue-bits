<script setup lang="ts">
import { useInView } from '@/composables/useInView';
import { useReducedMotion } from '@/composables/useReducedMotion';
import { useColorMode } from '@/composables/useTheme';
import { toolsLinkProps } from '@/utils/pro';
import { ArrowUpRight, ImageIcon, Palette, Shapes, Video, Volume2 } from 'lucide-vue-next';
import { computed, ref } from 'vue';
import './Tools.css';

const PLACEMENT = 'landing-tools';

const TOOLS = [
  {
    id: 'background-studio',
    label: 'Background Studio',
    tagline: 'Animated backgrounds',
    icon: Palette,
    blurb: 'Tune a background and export a 4K image, a looping video or React code.'
  },
  {
    id: 'center-stage',
    label: 'Center Stage',
    tagline: 'Product shots and mockups',
    icon: Video,
    blurb: 'Turn a screenshot or recording into a product shot with device mockups.'
  },
  {
    id: 'shape-magic',
    label: 'Shape Magic',
    tagline: 'Logo marks and 3D materials',
    icon: Shapes,
    blurb: 'Draw a mark or import your SVG, then try it in chrome, glass or neon.'
  },
  {
    id: 'texture-lab',
    label: 'Texture Lab',
    tagline: 'Photo and video effects',
    icon: ImageIcon,
    blurb: 'Layer grain, halftone and ASCII effects on a photo, video or camera feed.'
  },
  {
    id: 'sound-lab',
    label: 'Sound Lab',
    tagline: 'Interface and video sounds',
    icon: Volume2,
    blurb: 'Tune a sound and download it or install it in your app with one command.'
  }
].map(tool => ({ ...tool, link: toolsLinkProps(`/tools/${tool.id}`, PLACEMENT) }));

const allToolsLink = toolsLinkProps('/tools', PLACEMENT);

const { isLight } = useColorMode();
const theme = computed(() => (isLight.value ? 'light' : 'dark'));
const gallery = ref<HTMLElement | null>(null);
const visible = useInView(gallery, '0px');
const active = ref(0);
const hovered = ref(false);
const focused = ref(false);
const reduce = useReducedMotion();
const playing = computed(() => visible.value && !hovered.value && !focused.value && !reduce.value);

function onCardPointerEnter(event: PointerEvent, index: number) {
  if (event.pointerType === 'mouse') {
    hovered.value = true;
    active.value = index;
  }
}

function onCardFocus(index: number) {
  focused.value = true;
  active.value = index;
}

function advance(index: number) {
  active.value = (index + 1) % TOOLS.length;
}
</script>

<template>
  <section class="ln-tools-section">
    <div class="ln-tools-inner">
      <header class="ln-section-heading">
        <h2 class="ln-tools-title">Free creative tools</h2>
        <a v-bind="allToolsLink">
          Explore all {{ TOOLS.length }} tools
          <ArrowUpRight :size="16" aria-hidden="true" />
        </a>
      </header>
      <div ref="gallery" class="ln-tools-gallery">
        <div class="ln-tools-layout">
          <div class="ln-tools-list" @pointerleave="hovered = false" @focusout="focused = false">
            <a
              v-for="(tool, i) in TOOLS"
              :key="tool.id"
              class="ln-tools-card"
              v-bind="tool.link"
              :data-active="active === i || undefined"
              @pointerenter="onCardPointerEnter($event, i)"
              @focus="onCardFocus(i)"
            >
              <component :is="tool.icon" :size="20" :stroke-width="1.65" aria-hidden="true" />
              <div>
                <h3>{{ tool.label }}</h3>
                <p class="ln-tools-desc">{{ tool.blurb }}</p>
                <p class="ln-tools-tag">{{ tool.tagline }}</p>
              </div>
              <ArrowUpRight :size="16" :stroke-width="1.7" aria-hidden="true" />
              <span
                v-if="active === i && !reduce"
                class="ln-tools-progress"
                aria-hidden="true"
                :style="{ animationPlayState: playing ? 'running' : 'paused' }"
                @animationend="advance(i)"
              />
            </a>
          </div>
          <div class="ln-tools-frame" aria-hidden="true">
            <div class="ln-tools-shots">
              <img
                v-for="(tool, i) in TOOLS"
                :key="tool.id"
                :class="i === active ? 'is-active' : ''"
                :src="`/assets/tools/${tool.id}-${theme}.webp`"
                alt=""
                width="1680"
                height="1040"
                loading="lazy"
                decoding="async"
                draggable="false"
              />
            </div>
          </div>
        </div>
      </div>
    </div>
  </section>
</template>
