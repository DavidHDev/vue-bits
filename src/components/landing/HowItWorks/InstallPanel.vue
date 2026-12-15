<script setup lang="ts">
import { registryUrl } from '@/constants/cli';
import { Check, Terminal } from 'lucide-vue-next';
import { computed, ref } from 'vue';
import AgentIcon from '../Agents/AgentIcon.vue';
import CopyAction from '../CopyAction.vue';

const props = defineProps<{ palette: string; usage: string; command: string }>();

const METHODS = ['Terminal', 'Claude Code', 'Cursor', 'Codex'];

const method = ref('Terminal');
const cli = computed(() => method.value === 'Terminal');
const request = computed(
  () => 'Add the Vue Bits Grainient background to my hero section using the ' + props.palette + ' palette.'
);
const prompt = computed(() =>
  [
    request.value,
    'Install it with ' + props.command + '.',
    'Registry source and dependencies: ' + registryUrl('grainient'),
    'Apply these settings behind the existing hero content and keep the text readable.',
    props.usage
  ].join('\n\n')
);
</script>

<template>
  <div id="agents" class="ln-how-window">
    <div class="ln-how-methods" role="group" aria-label="Installation method">
      <button
        v-for="name in METHODS"
        :key="name"
        type="button"
        :data-agent="name"
        :aria-pressed="name === method"
        @click="method = name"
      >
        <Terminal v-if="name === 'Terminal'" :size="17" aria-hidden="true" />
        <AgentIcon v-else :name="name" />
        <span>{{ name }}</span>
      </button>
    </div>
    <div class="ln-how-term">
      <div class="ln-how-input">
        <span aria-hidden="true">{{ cli ? '$' : '›' }}</span>
        <code>{{ cli ? command : request }}</code>
        <CopyAction
          :key="cli ? 'cli' : prompt"
          :label="cli ? 'Copy install command' : 'Copy prompt for ' + method"
          :text="cli ? command : prompt"
          class="ln-how-copy"
          :size="15"
        />
      </div>
      <div :key="method" class="ln-how-output" aria-label="Example output">
        <span>
          <Check :size="14" aria-hidden="true" />
          {{ cli ? 'Checked registry' : 'Installed Grainient.vue' }}
        </span>
        <span>
          <Check :size="14" aria-hidden="true" />
          {{ cli ? 'Created components/Grainient.vue' : 'Applied the ' + palette + ' palette' }}
        </span>
      </div>
    </div>
  </div>
</template>
