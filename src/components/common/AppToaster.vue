<template>
  <Toaster class="vb-toasts" position="bottom-right" offset="32px" expand :gap="8" :visible-toasts="2">
    <template #success-icon>
      <Check :size="16" :stroke-width="2.2" />
    </template>
    <template #error-icon>
      <CircleAlert :size="16" />
    </template>
    <template #info-icon>
      <Info :size="16" />
    </template>
  </Toaster>
</template>

<script setup lang="ts">
import { Toaster } from 'vue-sonner';
import { Check, CircleAlert, Info } from 'lucide-vue-next';
</script>
