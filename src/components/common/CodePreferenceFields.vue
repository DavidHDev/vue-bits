<script setup lang="ts">
import { useMotionPreference } from '@/composables/useMotionPreference';
import type { MotionPreference } from '@/utils/motionPreference';
import './CodePreferenceFields.css';

const MOTION: [MotionPreference, string, string][] = [
  ['system', 'System', 'Follow your device’s motion setting'],
  ['full', 'Full', 'Play animations across Vue Bits'],
  ['reduced', 'Reduced', 'Reduce animations across Vue Bits']
];

const { motionPreference, setMotionPreference } = useMotionPreference();
</script>

<template>
  <div role="group" aria-label="Motion">
    <span class="code-pref-label">Motion</span>
    <div class="code-pref-options">
      <button
        v-for="[id, name, title] in MOTION"
        :key="id"
        type="button"
        class="code-pref-choice"
        :title="title"
        :aria-pressed="motionPreference === id"
        @click="setMotionPreference(id)"
      >
        {{ name }}
      </button>
    </div>
  </div>
</template>
