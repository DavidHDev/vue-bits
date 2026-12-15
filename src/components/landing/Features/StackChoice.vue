<script setup lang="ts">
defineProps<{ label: string; options: string[]; value: string }>();
const emit = defineEmits<{ change: [value: string] }>();
</script>

<template>
  <div
    role="group"
    :aria-label="label"
    class="ln-feat-choice"
    :data-count="options.length"
    :style="{ '--index': options.indexOf(value) }"
  >
    <button
      v-for="option in options"
      :key="option"
      type="button"
      :aria-pressed="option === value"
      @click="emit('change', option)"
    >
      {{ option }}
    </button>
  </div>
</template>
