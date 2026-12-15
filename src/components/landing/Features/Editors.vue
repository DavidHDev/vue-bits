<script setup lang="ts">
import { useNearOnce } from '@/composables/useNearOnce';
import { toolsLinkProps } from '@/utils/pro';
import { Image02Icon, PaintBoardIcon, Shapes01Icon, Video01Icon, VolumeHighIcon } from '@hugeicons/core-free-icons';
import { HugeiconsIcon } from '@hugeicons/vue';
import { ArrowUpRight } from 'lucide-vue-next';
import { ref } from 'vue';

const TOOLS = [
  { id: 'background-studio', label: 'Background Studio', icon: PaintBoardIcon },
  { id: 'center-stage', label: 'Center Stage', icon: Video01Icon },
  { id: 'shape-magic', label: 'Shape Magic', icon: Shapes01Icon },
  { id: 'texture-lab', label: 'Texture Lab', icon: Image02Icon },
  { id: 'sound-lab', label: 'Sound Lab', icon: VolumeHighIcon }
].map(tool => ({ ...tool, link: toolsLinkProps(`/tools/${tool.id}`, 'landing-features') }));

const root = ref<HTMLElement | null>(null);
const near = useNearOnce(root, '320px 0px');
const active = ref(0);
</script>

<template>
  <div ref="root" class="ln-feat-tools">
    <img v-if="near" src="/assets/videos/beams.webp" alt="" decoding="async" />
    <div class="ln-feat-dock" :style="{ '--active': active }">
      <a
        v-for="(tool, index) in TOOLS"
        :key="tool.id"
        v-bind="tool.link"
        :aria-label="tool.label"
        @pointerenter="active = index"
        @focus="active = index"
      >
        <HugeiconsIcon :icon="tool.icon" :size="20" :stroke-width="1.7" />
      </a>
      <div class="ln-feat-labels" aria-hidden="true">
        <span
          v-for="(tool, index) in TOOLS"
          :key="tool.id"
          :data-active="index === active"
          :style="{ '--offset': Math.sign(index - active) }"
        >
          {{ tool.label }}
          <ArrowUpRight :size="13" />
        </span>
      </div>
    </div>
  </div>
</template>
