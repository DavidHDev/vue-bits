<script setup lang="ts">
import { jsrepoAddSnippet, PKG_MANAGERS, PKG_TO_RUNNER, shadcnAddSnippet, type PackageManager } from '@/constants/cli';
import { computed, ref } from 'vue';
import CopyAction from '../CopyAction.vue';
import StackChoice from './StackChoice.vue';

const CLIS = ['shadcn', 'jsrepo'];

const cli = ref('shadcn');
const manager = ref<PackageManager>('npm');
const command = computed(() =>
  cli.value === 'jsrepo' ? jsrepoAddSnippet('aurora', manager.value) : shadcnAddSnippet('aurora', manager.value)
);
const prefix = computed(
  () => PKG_TO_RUNNER[manager.value] + ' ' + (cli.value === 'jsrepo' ? 'jsrepo' : 'shadcn@latest')
);
</script>

<template>
  <div class="ln-feat-stack">
    <StackChoice label="CLI" :options="CLIS" :value="cli" @change="cli = $event" />
    <StackChoice
      label="Package manager"
      :options="PKG_MANAGERS"
      :value="manager"
      @change="manager = $event as PackageManager"
    />
    <CopyAction
      :key="command"
      :label="'Copy install command for Aurora with ' + prefix"
      :text="command"
      class="ln-feat-install"
    >
      <code>
        <b>{{ prefix }}</b>
        add …/Aurora.json
      </code>
    </CopyAction>
  </div>
</template>
