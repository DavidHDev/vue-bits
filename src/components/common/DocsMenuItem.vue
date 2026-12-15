<template>
  <div
    :class="itemClass"
    :role="checked === undefined ? 'menuitem' : 'menuitemradio'"
    data-part="item"
    :aria-checked="checked === undefined ? undefined : checked"
    :data-state="checked === undefined ? undefined : checked ? 'checked' : 'unchecked'"
    :data-disabled="disabled ? '' : undefined"
    tabindex="-1"
    @click="select"
  >
    <slot />
  </div>
</template>

<script setup lang="ts">
import { useDocsMenu } from './docsMenu';

const props = withDefaults(
  defineProps<{ itemClass?: string; disabled?: boolean; keepOpen?: boolean; checked?: boolean }>(),
  {
    itemClass: 'docs-menu-item',
    disabled: false,
    keepOpen: false,
    checked: undefined
  }
);

const emit = defineEmits<{ select: [] }>();

const menu = useDocsMenu();

function select() {
  if (props.disabled) return;
  emit('select');
  if (!props.keepOpen) menu?.close(true);
}
</script>
