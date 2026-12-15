<script setup lang="ts">
defineProps<{ title: string; depth?: number }>();

let offset = { x: 0, y: 0 };
let drag: { x: number; y: number } | null = null;

const down = (event: PointerEvent) => {
  if (event.button !== 0 || (event.target as Element).closest('button')) return;
  if (window.matchMedia('(max-width: 768px)').matches) return;
  drag = { x: event.clientX - offset.x, y: event.clientY - offset.y };
  (event.currentTarget as HTMLElement).setPointerCapture(event.pointerId);
};

const move = (event: PointerEvent) => {
  if (!drag) return;
  const x = event.clientX - drag.x;
  const y = event.clientY - drag.y;
  offset = { x, y };
  const node = (event.currentTarget as HTMLElement).parentElement;
  if (node) node.style.transform = `translate3d(${x}px, ${y}px, 0)`;
};

const up = () => {
  drag = null;
};
</script>

<template>
  <div class="lh-window" :data-depth="depth">
    <div class="lh-window-bar" @pointerdown="down" @pointermove="move" @pointerup="up" @pointercancel="up">
      {{ title }}
      <slot name="action" />
    </div>
    <div class="lh-well"><slot /></div>
    <div v-if="$slots.status" class="lh-window-status"><slot name="status" /></div>
  </div>
</template>
