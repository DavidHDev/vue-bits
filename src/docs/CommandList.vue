<template>
  <ul class="docs-cmds">
    <li v-for="item in items" :key="item.key" class="docs-cmd">
      <span class="docs-cmd-head">
        <slot name="icon" :item="item" />
        {{ item.label }}
      </span>
      <span class="docs-cmd-line" :class="{ 'is-block': item.command.includes('\n') }">
        <CommandCode :command="item.command" :target="item.target" />
        <DocsCopyButton :text="item.target ? `${item.command} ${item.target}` : item.command" />
      </span>
      <span v-if="$slots.note" class="docs-cmd-note"><slot name="note" :item="item" /></span>
    </li>
  </ul>
</template>

<script setup lang="ts">
import { h, type FunctionalComponent } from 'vue';
import DocsCopyButton from './DocsCopyButton.vue';

export type CommandItem = { key: string; label: string; command: string; target?: string };

defineProps<{ items: CommandItem[] }>();

const CommandCode: FunctionalComponent<{ command: string; target?: string }> = ({ command, target }) =>
  h(
    'code',
    { class: 'docs-cmd-code' },
    target ? [command, ' ', h('span', { class: 'docs-cmd-target' }, target)] : command
  );
CommandCode.props = ['command', 'target'];
</script>
