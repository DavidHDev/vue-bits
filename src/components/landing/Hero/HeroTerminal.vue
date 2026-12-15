<script setup lang="ts">
import { useInView } from '@/composables/useInView';
import { computed, h, ref, watch } from 'vue';

const props = defineProps<{ command: string; output: string[]; reduced: boolean }>();

const root = ref<HTMLElement | null>(null);
const visible = useInView(root, '0px');
let started = false;
const typed = ref(props.reduced ? props.command.length : 0);
const shown = ref(props.reduced ? props.output.length : 0);
const done = computed(() => shown.value >= props.output.length);
const typing = computed(() => typed.value < props.command.length);

watch(
  () => [done.value, props.reduced, visible.value] as const,
  ([isDone, reduced, isVisible], _, onCleanup) => {
    if (isDone) return;
    if (reduced || (!isVisible && started)) {
      typed.value = props.command.length;
      shown.value = props.output.length;
      return;
    }
    if (!isVisible) return;
    started = true;
    let timer = 0;
    const later = (fn: () => void, ms: number) => {
      timer = window.setTimeout(fn, ms);
    };
    const reveal = (count: number) => {
      shown.value = count;
      if (count < props.output.length) later(() => reveal(count + 1), 560);
    };
    const type = (count: number) => {
      typed.value = count;
      if (count < props.command.length) later(() => type(count + 1), 18 + ((count * 37) % 29));
      else later(() => reveal(1), 480);
    };
    later(() => type(1), 1500);
    onCleanup(() => window.clearTimeout(timer));
  },
  { immediate: true }
);

const Lines = () => [
  h('div', { class: 'lh-term-line' }, [
    h('span', { class: 'lh-term-prompt' }, '$'),
    ' ',
    props.command.slice(0, typed.value),
    typing.value && typed.value > 0 ? h('span', { class: 'lh-caret' }) : null,
    h('span', { class: 'lh-term-rest' }, props.command.slice(typed.value))
  ]),
  ...props.output.map((line, index) =>
    h('div', { key: line, class: 'lh-term-line lh-term-out', 'data-shown': index < shown.value ? '' : undefined }, [
      h('span', { class: 'lh-term-ok' }, line.slice(0, 1)),
      line.slice(1),
      done.value && visible.value && index === props.output.length - 1
        ? h('span', { class: 'lh-caret lh-caret--idle' })
        : null
    ])
  )
];
</script>

<template>
  <div ref="root" class="lh-term">
    <Lines />
  </div>
</template>
