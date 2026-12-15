<template>
  <main class="app-container docs-app">
    <Navbar :show-docs="true" />
    <section class="category-wrapper">
      <Sidebar v-if="showSidebar" />
      <router-view />
      <aside v-if="!showMobileBar" class="right-panel" aria-label="React Bits Pro">
        <div class="right-panel-inner">
          <ProCard />
        </div>
      </aside>
    </section>
    <ProCardMobile v-if="showMobileBar" />
    <AppToaster />
  </main>
</template>

<script setup lang="ts">
import { onBeforeUnmount, ref } from 'vue';
import AppToaster from '../common/AppToaster.vue';
import ProCard from '../common/Pro/ProCard.vue';
import ProCardMobile from '../common/Pro/ProCardMobile.vue';
import Navbar from '../landing/Navbar/Navbar.vue';
import Sidebar from '../navs/Sidebar.vue';

const useMediaQuery = (query: string) => {
  const list = window.matchMedia(query);
  const matches = ref(list.matches);
  const update = () => (matches.value = list.matches);
  list.addEventListener('change', update);
  onBeforeUnmount(() => list.removeEventListener('change', update));
  return matches;
};

const showSidebar = useMediaQuery('(min-width: 968px)');
const showMobileBar = useMediaQuery('(max-width: 1000px)');
</script>
