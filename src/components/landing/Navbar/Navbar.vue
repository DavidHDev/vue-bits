<script setup lang="ts">
import DocsMobileMenu from '@/components/navs/DocsMobileMenu.vue';
import { useSearch } from '@/composables/useSearch';
import { formatStars, useStars } from '@/composables/useStars';
import { useColorMode } from '@/composables/useTheme';
import { CATEGORIES } from '@/constants/Categories';
import { proLinkProps } from '@/utils/pro';
import { Fa6Github } from 'vue-icons-plus/fa6';
import { LuMoon, LuSearch, LuSun } from 'vue-icons-plus/lu';
import { computed, onBeforeUnmount, onMounted, ref, watch, watchEffect } from 'vue';
import { useRoute } from 'vue-router';
import Logo from '../../../assets/logos/vue-bits-logo.svg';
import NavbarPreferences from './NavbarPreferences.vue';
import './Navbar.css';

const { showDocs = false } = defineProps<{ showDocs?: boolean }>();

const GITHUB_URL = 'https://github.com/DavidHDev/vue-bits';
const DOCS_PRO_LINK = proLinkProps('/', 'docs-navbar');

const slugify = (value: string) => value.replace(/\s+/g, '-').toLowerCase();
const DOCS_MATCHES = ['/c', '/favorites', ...CATEGORIES.map(category => `/${slugify(category.name)}`)];

const NAV_LINKS = [{ label: 'Docs', to: '/get-started/introduction', match: DOCS_MATCHES }];

const route = useRoute();
const stars = useStars();
const { isLight, toggleColorMode } = useColorMode();
const { toggleSearch } = useSearch();

const scrolled = ref(false);
const menuOpen = ref(false);
const menuButton = ref<HTMLButtonElement | null>(null);
const docsMenu = ref<InstanceType<typeof DocsMobileMenu> | null>(null);
const linksEl = ref<HTMLElement | null>(null);
const highlightEl = ref<HTMLElement | null>(null);

const formattedStars = computed(() => formatStars(stars.value));

const isActive = (match: string | string[]) =>
  (Array.isArray(match) ? match : [match]).some(path => route.path === path || route.path.startsWith(`${path}/`));

function handleMobileMenuKey(event: KeyboardEvent) {
  if (!menuOpen.value || event.defaultPrevented || event.isComposing) return;
  const button = menuButton.value;
  if (!button) return;
  if (event.key === 'Escape') {
    event.preventDefault();
    menuOpen.value = false;
    button.focus({ preventScroll: true });
    return;
  }

  const menu = docsMenu.value?.menu;
  if (!showDocs || event.key !== 'Tab' || !menu) return;
  const items = menu.querySelectorAll<HTMLElement>('a[href]:not([tabindex="-1"]), input');
  const first = items[0];
  const last = items[items.length - 1];
  if (event.target === button && !event.shiftKey) {
    event.preventDefault();
    first?.focus();
  } else if (event.target === (event.shiftKey ? first : last)) {
    event.preventDefault();
    button.focus({ preventScroll: true });
  }
}

function toggleMenu() {
  if (!menuOpen.value) menuButton.value?.focus({ preventScroll: true });
  menuOpen.value = !menuOpen.value;
}

function closeMenu() {
  menuOpen.value = false;
}

watch(menuOpen, open => {
  document.body.style.overflow = open ? 'hidden' : '';
});

watchEffect(onCleanup => {
  if (!menuOpen.value) return;
  const wide = window.matchMedia(`(min-width: ${showDocs ? 968 : 769}px)`);
  const close = () => {
    if (wide.matches) menuOpen.value = false;
  };
  wide.addEventListener('change', close);
  onCleanup(() => wide.removeEventListener('change', close));
});

function onScroll() {
  scrolled.value = window.scrollY > 8;
}

watchEffect(onCleanup => {
  if (showDocs) {
    scrolled.value = false;
    return;
  }
  onScroll();
  window.addEventListener('scroll', onScroll, { passive: true });
  onCleanup(() => window.removeEventListener('scroll', onScroll));
});

function positionHighlight(el: HTMLElement | null) {
  const highlight = highlightEl.value;
  const container = linksEl.value;
  if (!highlight || !container || !el) return;
  const linkRect = el.getBoundingClientRect();
  const containerRect = container.getBoundingClientRect();
  highlight.style.width = `${linkRect.width}px`;
  highlight.style.height = `${linkRect.height}px`;
  highlight.style.transform = `translateX(${linkRect.left - containerRect.left}px)`;
  highlight.style.opacity = '1';
}

function getActiveEl(): HTMLElement | null {
  return linksEl.value?.querySelector<HTMLElement>('.ln-navbar-link-active') ?? null;
}

function handleLinkHover(event: MouseEvent) {
  positionHighlight(event.currentTarget as HTMLElement);
}

function handleLinksLeave() {
  const activeEl = getActiveEl();
  if (activeEl) {
    positionHighlight(activeEl);
  } else if (highlightEl.value) {
    highlightEl.value.style.opacity = '0';
  }
}

let linksObserver: ResizeObserver | null = null;

onMounted(() => {
  if (linksEl.value) {
    linksObserver = new ResizeObserver(handleLinksLeave);
    linksObserver.observe(linksEl.value);
  }
  handleLinksLeave();
});

watch(() => route.path, handleLinksLeave, { flush: 'post' });

onBeforeUnmount(() => {
  linksObserver?.disconnect();
  document.body.style.overflow = '';
});
</script>

<template>
  <header
    :class="['ln-navbar', showDocs ? 'ln-navbar-docs' : 'ln-navbar-landing', { 'ln-navbar-scrolled': scrolled }]"
    @keydown="handleMobileMenuKey"
  >
    <div class="ln-navbar-inner">
      <div class="ln-navbar-left">
        <RouterLink to="/" class="ln-navbar-logo" aria-label="Vue Bits home">
          <img :src="Logo" alt="Vue Bits" />
        </RouterLink>

        <span class="ln-navbar-divider" aria-hidden="true">/</span>

        <nav ref="linksEl" class="ln-navbar-links" @mouseleave="handleLinksLeave">
          <div ref="highlightEl" class="ln-navbar-link-highlight" />
          <RouterLink
            v-for="{ label, to, match } in NAV_LINKS"
            :key="to"
            :class="['ln-navbar-link', { 'ln-navbar-link-active': isActive(match) }]"
            :to="to"
            @mouseenter="handleLinkHover"
          >
            {{ label }}
          </RouterLink>
        </nav>
      </div>

      <div class="ln-navbar-right">
        <button
          v-if="showDocs"
          class="ln-navbar-icon-btn ln-navbar-search-btn"
          aria-label="Search"
          @click="toggleSearch"
        >
          <LuSearch :size="15" />
          <span class="ln-navbar-search-text">Search components</span>
          <kbd class="ln-navbar-kbd">/</kbd>
        </button>

        <NavbarPreferences v-if="showDocs" @open="closeMenu" />

        <div class="ln-navbar-actions">
          <button
            v-if="showDocs"
            class="ln-navbar-icon-btn ln-navbar-theme-btn"
            :aria-label="isLight ? 'Switch to dark mode' : 'Switch to light mode'"
            :title="isLight ? 'Dark mode' : 'Light mode'"
            @click="toggleColorMode"
          >
            <LuMoon v-if="isLight" :size="16" />
            <LuSun v-else :size="16" />
          </button>

          <a
            class="ln-navbar-github"
            :href="GITHUB_URL"
            target="_blank"
            rel="noopener noreferrer"
            :aria-label="`Vue Bits on GitHub, ${formattedStars} stars`"
          >
            <Fa6Github :size="16" />
            <span>{{ formattedStars }}</span>
          </a>

          <a v-if="showDocs" class="ln-navbar-pro ln-navbar-pro-docs" v-bind="DOCS_PRO_LINK">
            <span class="ln-navbar-pro-label ln-navbar-pro-label-desktop">React Bits Pro</span>
            <span class="ln-navbar-pro-label ln-navbar-pro-label-mobile">Pro</span>
            <svg
              width="13"
              height="13"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              stroke-width="2"
              stroke-linecap="round"
              stroke-linejoin="round"
              aria-hidden="true"
            >
              <path d="M7 17 17 7" />
              <path d="M7 7h10v10" />
            </svg>
          </a>
        </div>
        <button
          ref="menuButton"
          :class="['ln-navbar-hamburger', { open: menuOpen }]"
          aria-label="Menu"
          :aria-expanded="menuOpen"
          :aria-controls="menuOpen ? 'mobile-navigation' : undefined"
          @click="toggleMenu"
        >
          <span />
          <span />
          <span />
        </button>
      </div>

      <div v-if="menuOpen && !showDocs" id="mobile-navigation" class="ln-navbar-mobile-menu">
        <RouterLink
          v-for="{ label, to } in NAV_LINKS"
          :key="to"
          class="ln-navbar-mobile-link"
          :to="to"
          @click="closeMenu"
        >
          {{ label }}
        </RouterLink>
        <a
          :href="GITHUB_URL"
          target="_blank"
          rel="noopener noreferrer"
          class="ln-navbar-mobile-link"
          @click="closeMenu"
        >
          <span style="display: inline-flex; align-items: center; gap: 8px">
            <Fa6Github :size="14" />
            GitHub
          </span>
          <span style="opacity: 0.6">{{ formattedStars }}</span>
        </a>
      </div>

      <DocsMobileMenu v-if="menuOpen && showDocs" ref="docsMenu" @close="closeMenu" @keydown="handleMobileMenuKey" />
    </div>
  </header>
</template>
