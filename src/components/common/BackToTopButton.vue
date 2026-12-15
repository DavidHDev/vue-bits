<template>
  <button
    type="button"
    class="back-to-top"
    :class="{ 'back-to-top--visible': visible, 'back-to-top--press': !reduceMotion }"
    :aria-hidden="!visible"
    aria-label="Back to top"
    @click="visible && scrollToTop()"
  >
    <FiArrowUp :size="16" color="var(--text-primary)" />
  </button>
</template>

<script setup lang="ts">
import { toast } from 'vue-sonner';
import { FiArrowUp } from 'vue-icons-plus/fi';
import { h, markRaw, onMounted, onUnmounted, ref } from 'vue';
import { useReducedMotion } from '@/composables/useReducedMotion';

const visible = ref(false);
const reduceMotion = useReducedMotion();

const MESSAGES: [string, string][] = [
  ['🐴', 'Country roads, take me home!'],
  ['🚀', 'To infinity and beyond!'],
  ['🦾', 'Get to the choppa!'],
  ['🚕', 'Grove Street, home...'],
  ['🐉', 'Fus Ro Dah!'],
  ['🍄', 'The princess is in another castle!'],
  ['🦸‍♂️', 'Avengers, assemble!'],
  ['🗡️', 'It’s dangerous to go alone! Take this.'],
  ['📜', 'A wizard is never late.'],
  ['💍', 'Foul Tarnished, in search of the Elden Ring!'],
  ['🐊', 'See you later, alligator.'],
  ['🔥', 'Dracarys!']
];

const scrollToTop = () => {
  window.scrollTo(0, 0);
  const [icon, message] = MESSAGES[Math.floor(Math.random() * MESSAGES.length)];
  toast(message, { icon: markRaw({ render: () => h('span', { 'aria-hidden': 'true' }, icon) }) });
};

const onScroll = () => {
  visible.value = window.scrollY > 500;
};

onMounted(() => {
  window.addEventListener('scroll', onScroll);
});

onUnmounted(() => {
  window.removeEventListener('scroll', onScroll);
});
</script>

<style>
.back-to-top {
  position: fixed;
  right: calc(
    var(--app-gutter, 32px) + var(--content-inset-right, 0px) +
      max(
        0px,
        (
            100% - 2 * var(--app-gutter, 32px) - var(--content-inset-left, 0px) - var(--content-inset-right, 0px) -
              var(--content-col-max, 1080px)
          ) /
          2
      )
  );
  bottom: 1em;
  z-index: 98;
  display: inline-flex;
  width: 44px;
  min-width: 44px;
  height: 44px;
  align-items: center;
  justify-content: center;
  padding: 0;
  border-radius: 12px;
  font-size: 14px;
  font-weight: 500;
  cursor: default;
  opacity: 0;
  transition:
    opacity var(--transition-slow),
    transform var(--dur-press) var(--ease-out);
}

.back-to-top--visible {
  bottom: 6em;
  cursor: pointer;
  opacity: 1;
}

.back-to-top--press:active {
  transform: scale(0.94);
}

@media (min-width: 768px) {
  .back-to-top--visible {
    bottom: 2.5em;
  }
}

@media only screen and (max-width: 1000px) {
  .back-to-top {
    bottom: calc(84px + env(safe-area-inset-bottom)) !important;
  }
}
</style>
