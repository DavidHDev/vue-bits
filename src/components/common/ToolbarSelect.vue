<template>
  <div ref="rootRef" class="docs-catalog-picker" :style="{ width }">
    <label :id="labelId" class="sr-only">{{ label }}</label>
    <DocsMenu
      placement="bottom-start"
      :gutter="8"
      :min-width="menuWidth"
      content-class="docs-catalog-menu"
      @open-change="onOpenChange"
    >
      <template #trigger>
        <button
          type="button"
          class="docs-catalog-trigger"
          :name="name"
          aria-haspopup="listbox"
          :aria-labelledby="labelId"
        >
          <HugeiconsIcon :icon="icon" :size="15" :stroke-width="1.7" aria-hidden="true" />
          <span data-part="value-text">{{ modelValue }}</span>
          <HugeiconsIcon :icon="ArrowDown01Icon" :size="13" :stroke-width="1.8" aria-hidden="true" />
        </button>
      </template>
      <DocsMenuItem
        v-for="option in options"
        :key="option"
        :checked="option === modelValue"
        @select="emit('update:modelValue', option)"
      >
        {{ option }}
        <div
          data-part="item-indicator"
          :data-state="option === modelValue ? 'checked' : 'unchecked'"
          :hidden="option !== modelValue"
        >
          <HugeiconsIcon :icon="Tick02Icon" :size="14" :stroke-width="1.8" aria-hidden="true" />
        </div>
      </DocsMenuItem>
    </DocsMenu>
  </div>
</template>

<script setup lang="ts">
import { ArrowDown01Icon, Tick02Icon } from '@hugeicons/core-free-icons';
import { HugeiconsIcon } from '@hugeicons/vue';
import { ref, useId } from 'vue';
import DocsMenu from './DocsMenu.vue';
import DocsMenuItem from './DocsMenuItem.vue';

withDefaults(
  defineProps<{
    modelValue: string;
    options: string[];
    label: string;
    icon: typeof ArrowDown01Icon;
    name?: string;
    width?: string;
  }>(),
  { name: undefined, width: undefined }
);

const emit = defineEmits<{ 'update:modelValue': [value: string] }>();

const labelId = useId();
const rootRef = ref<HTMLElement | null>(null);
const menuWidth = ref<string | undefined>(undefined);

function onOpenChange(open: boolean) {
  if (open && rootRef.value) menuWidth.value = `${rootRef.value.offsetWidth}px`;
}
</script>
