<script setup lang="ts">
import { PRESETS } from '@/demo/Backgrounds/presets/Grainient';
import { ArrowRight, ArrowUpRight, CodeXml, Eye } from 'lucide-vue-next';
import { computed, ref } from 'vue';
import CopyAction from '../CopyAction.vue';
import GrainientPreview from './GrainientPreview.vue';
import InstallPanel from './InstallPanel.vue';
import './HowItWorks.css';

const PALETTES = ['Ember', 'Lagoon', 'Dusk', 'Satin'];
const COMMAND = 'npx jsrepo add https://vue-bits.dev/r/Grainient';

const palette = ref(PALETTES[0]);
const showCode = ref(false);
const settings = computed(() => PRESETS[palette.value.toLowerCase()]);
const usage = computed(() =>
  [
    "import Grainient from './Grainient.vue';",
    '',
    '<Grainient',
    '  :colors="[\'' + settings.value.colors.join("', '") + '\']"',
    '  :angle="' + settings.value.angle + '"',
    '  :flow="' + settings.value.flow + '"',
    '  :bands="' + settings.value.bands + '"',
    '  :silk="' + settings.value.silk + '"',
    '  :softness="' + settings.value.softness + '"',
    '  :intro="false"',
    '/>'
  ].join('\n')
);
const swatch = (name: string) => 'linear-gradient(45deg,' + PRESETS[name.toLowerCase()].colors.join(',') + ')';
</script>

<template>
  <section class="ln-how-section" aria-labelledby="ln-how-title">
    <div class="ln-how-inner">
      <div class="ln-how-copy-block">
        <h2 id="ln-how-title" class="ln-how-title">One command. Your code.</h2>
        <p class="ln-how-sub">
          Install a component from your terminal or copy a prompt for your coding agent. The source goes straight into
          your project.
        </p>
        <div class="ln-how-links">
          <RouterLink to="/get-started/installation">
            Installation guide
            <ArrowRight :size="15" />
          </RouterLink>
          <RouterLink to="/get-started/mcp">
            Set up MCP
            <ArrowRight :size="15" />
          </RouterLink>
        </div>
        <InstallPanel :palette="palette" :usage="usage" :command="COMMAND" />
      </div>
      <div class="ln-how-visual">
        <div class="ln-how-stage">
          <div v-if="showCode" class="ln-how-source">
            <CopyAction class="ln-how-copy" :text="usage" label="Copy usage code" :size="16" />
            <pre><code>{{ usage }}</code></pre>
          </div>
          <GrainientPreview v-else :settings="settings" />
        </div>
        <div class="ln-how-controls">
          <RouterLink to="/backgrounds/grainient">
            Grainient
            <ArrowUpRight :size="15" />
          </RouterLink>
          <div class="ln-how-colors" role="group" aria-label="Grainient palette">
            <button
              v-for="name in PALETTES"
              :key="name"
              type="button"
              :aria-label="name"
              :aria-pressed="name === palette"
              @click="palette = name"
            >
              <span :style="{ background: swatch(name) }" />
            </button>
          </div>
          <button
            type="button"
            class="ln-how-mode"
            :aria-label="showCode ? 'Show preview' : 'Show code'"
            @click="showCode = !showCode"
          >
            <Eye v-if="showCode" :size="16" />
            <CodeXml v-else :size="16" />
            <span>{{ showCode ? 'Preview' : 'Code' }}</span>
          </button>
        </div>
      </div>
    </div>
  </section>
</template>
