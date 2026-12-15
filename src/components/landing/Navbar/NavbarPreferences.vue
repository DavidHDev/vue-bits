<script setup lang="ts">
import CodePreferenceFields from '@/components/common/CodePreferenceFields.vue';
import { LuSettings2 } from 'vue-icons-plus/lu';
import { ref, watch } from 'vue';

const emit = defineEmits<{ open: [] }>();

const open = ref(false);
const wrapper = ref<HTMLElement | null>(null);
const trigger = ref<HTMLButtonElement | null>(null);
let closeTimer: ReturnType<typeof setTimeout> | undefined;

watch(open, (isOpen, _, onCleanup) => {
  if (!isOpen) return;
  const dismiss = (event: PointerEvent) => {
    if (!wrapper.value?.contains(event.target as Node)) open.value = false;
  };
  const closeOnEscape = (event: KeyboardEvent) => {
    if (event.key !== 'Escape') return;
    if (wrapper.value?.contains(document.activeElement)) trigger.value?.focus();
    open.value = false;
  };
  document.addEventListener('keydown', closeOnEscape);
  document.addEventListener('pointerdown', dismiss);
  onCleanup(() => {
    clearTimeout(closeTimer);
    document.removeEventListener('keydown', closeOnEscape);
    document.removeEventListener('pointerdown', dismiss);
  });
});

function onPointerEnter(event: PointerEvent) {
  clearTimeout(closeTimer);
  if (event.pointerType === 'mouse') {
    emit('open');
    open.value = true;
  }
}

function onPointerLeave(event: PointerEvent) {
  const target = event.currentTarget as HTMLElement;
  if (event.pointerType === 'mouse' && !target.querySelector(':focus-visible')) {
    closeTimer = setTimeout(() => {
      open.value = false;
    }, 160);
  }
}

function onFocusIn() {
  clearTimeout(closeTimer);
}

function onFocusOut(event: FocusEvent) {
  const target = event.currentTarget as HTMLElement;
  if (!target.contains(event.relatedTarget as Node | null)) open.value = false;
}

function onClick(event: MouseEvent) {
  emit('open');
  if (event.detail && window.matchMedia('(hover: hover)').matches) open.value = true;
  else open.value = !open.value;
}
</script>

<template>
  <div
    ref="wrapper"
    class="ln-navbar-prefs-wrapper"
    @pointerenter="onPointerEnter"
    @pointerleave="onPointerLeave"
    @focusin="onFocusIn"
    @focusout="onFocusOut"
  >
    <button
      ref="trigger"
      class="ln-navbar-icon-btn ln-navbar-prefs-trigger"
      aria-label="Preferences"
      :aria-expanded="open"
      :aria-controls="open ? 'code-preferences' : undefined"
      @click="onClick"
    >
      <LuSettings2 :size="16" />
    </button>
    <div v-if="open" id="code-preferences" class="ln-navbar-prefs-menu">
      <CodePreferenceFields />
    </div>
  </div>
</template>
