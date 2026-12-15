import { readonly, ref } from 'vue';

const isSearchOpen = ref(false);

const openSearch = () => {
  isSearchOpen.value = true;
};
const closeSearch = () => {
  isSearchOpen.value = false;
};
const toggleSearch = () => {
  isSearchOpen.value = !isSearchOpen.value;
};

let installed = false;

export function installSearchShortcut() {
  if (installed || typeof window === 'undefined') return;
  installed = true;
  window.addEventListener('keydown', event => {
    if (event.defaultPrevented || event.isComposing) return;
    if ((event.metaKey || event.ctrlKey) && !event.altKey && event.key.toLowerCase() === 'k') {
      event.preventDefault();
      toggleSearch();
      return;
    }
    if (event.ctrlKey || event.metaKey || event.altKey) return;
    if (event.key === 'Escape') closeSearch();
    const target = event.target as HTMLElement | null;
    if (event.key !== '/' || target?.isContentEditable || target?.closest?.('input, textarea, select')) return;
    event.preventDefault();
    openSearch();
  });
}

export function useSearch() {
  return {
    isSearchOpen: readonly(isSearchOpen),
    mounted: readonly(isSearchOpen),
    openSearch,
    closeSearch,
    toggleSearch
  };
}
