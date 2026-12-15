<template>
  <dialog ref="dialogRef" class="search-backdrop" aria-label="Search" @cancel="closeSearch" @click="onBackdropClick">
    <div class="search-dialog">
      <div class="search-input-row">
        <HugeiconsIcon :icon="Search01Icon" :size="19" :stroke-width="1.7" aria-hidden="true" />
        <input
          ref="inputRef"
          class="search-input"
          role="combobox"
          aria-label="Search components"
          aria-controls="search-results"
          :aria-activedescendant="active ? `search-result-${selected}` : undefined"
          :aria-expanded="rows.length > 0"
          aria-autocomplete="list"
          autocomplete="off"
          :spellcheck="false"
          :value="input"
          placeholder="Search Vue Bits…"
          @input="onInput"
          @keydown="onKeyDown"
        />
        <button
          type="button"
          class="search-dismiss"
          :aria-label="input ? 'Clear search' : 'Close search'"
          @click="input ? clear() : closeSearch()"
        >
          <kbd v-if="!input">esc</kbd>
          <HugeiconsIcon :icon="Cancel01Icon" :size="16" :stroke-width="1.7" aria-hidden="true" />
        </button>
      </div>

      <div ref="resultsRef" class="search-results">
        <div id="search-results" role="listbox" aria-label="Search results" :hidden="!rows.length">
          <template v-for="group in groups" :key="group.title">
            <div v-if="group.items.length > 0" role="group" :aria-label="group.title">
              <div class="search-group-label">{{ group.title }}</div>
              <div :class="group.grid ? 'search-shortcuts' : 'search-list'">
                <div
                  v-for="item in group.items"
                  :id="`search-result-${rows.indexOf(item)}`"
                  :key="item.href"
                  class="search-row"
                  role="option"
                  :aria-selected="selected === rows.indexOf(item)"
                  @pointermove="event => onPointerMove(event, item)"
                  @mousedown.prevent
                  @click="select(item)"
                >
                  <span class="search-row-icon">
                    <HugeiconsIcon
                      :icon="item.icon ?? Search01Icon"
                      :size="18"
                      :stroke-width="1.7"
                      aria-hidden="true"
                    />
                  </span>
                  <span class="search-row-text">
                    <span class="search-row-title">
                      <template v-if="highlight">
                        <template v-for="(part, i) in item.name.split(highlight)" :key="i">
                          <mark v-if="i % 2">{{ part }}</mark>
                          <template v-else>{{ part }}</template>
                        </template>
                      </template>
                      <template v-else>{{ item.name }}</template>
                    </span>
                    <span v-if="item.context ?? item.category" class="search-row-meta">
                      {{ item.context ?? item.category }}
                    </span>
                  </span>
                  <span class="search-row-trail">
                    <HugeiconsIcon :icon="ArrowRight01Icon" :size="16" :stroke-width="1.7" aria-hidden="true" />
                  </span>
                </div>
              </div>
            </div>
          </template>
        </div>
        <div v-if="!rows.length" class="search-no-results">
          <span class="search-row-icon">
            <HugeiconsIcon :icon="Search01Icon" :size="21" :stroke-width="1.7" aria-hidden="true" />
          </span>
          <p role="status">
            No results for
            <strong>“{{ query }}”</strong>
          </p>
          <button type="button" @click="clear">Clear search</button>
        </div>
      </div>

      <div class="search-footer">
        <div class="search-hints" aria-hidden="true">
          <span>
            <kbd>
              <HugeiconsIcon :icon="ArrowUp01Icon" :size="13" :stroke-width="1.7" aria-hidden="true" />
            </kbd>
            <kbd>
              <HugeiconsIcon :icon="ArrowDown01Icon" :size="13" :stroke-width="1.7" aria-hidden="true" />
            </kbd>
            Navigate
          </span>
          <span>
            <kbd>
              <HugeiconsIcon :icon="ArrowTurnBackwardIcon" :size="13" :stroke-width="1.7" aria-hidden="true" />
            </kbd>
            Open
          </span>
        </div>
        <span role="status">
          {{ query && rows.length ? `${rows.length} ${rows.length === 1 ? 'result' : 'results'}` : '' }}
        </span>
      </div>
    </div>
  </dialog>
</template>

<script setup lang="ts">
import {
  ArrowDown01Icon,
  ArrowRight01Icon,
  ArrowTurnBackwardIcon,
  ArrowUp01Icon,
  Cancel01Icon,
  DashboardSquare01Icon,
  Image01Icon,
  Motion01Icon,
  MousePointerClickIcon,
  PuzzleIcon,
  Search01Icon,
  TextFontIcon
} from '@hugeicons/core-free-icons';
import { HugeiconsIcon } from '@hugeicons/vue';
import { computed, onBeforeUnmount, onMounted, ref } from 'vue';
import { useRouter } from 'vue-router';
import { useSearch } from '@/composables/useSearch';
import { CATEGORIES } from '@/constants/Categories';
import { componentMetadata } from '@/constants/Information';
import { getComponentMatchLabel, rankComponentSearch } from '@/utils/componentSearch';

type Icon = typeof Search01Icon;
type Item = {
  name: string;
  href: string;
  icon?: Icon;
  category?: string;
  description?: string;
  tags?: string[];
  context?: string;
  score?: number;
};
type Group = { title: string; items: Item[]; grid?: boolean };

const RECENTS_KEY = 'vuebits:search-recents';
const MAX_RECENTS = 5;

const readPreference = <T,>(key: string, fallback: T): T => {
  try {
    return JSON.parse(localStorage.getItem(key) ?? 'null') ?? fallback;
  } catch {
    return fallback;
  }
};

const savePreference = (key: string, value: unknown) => {
  try {
    localStorage.setItem(key, JSON.stringify(value));
  } catch {
    return;
  }
};

const categoryIcons: Record<string, Icon> = {
  'Text Animations': TextFontIcon,
  Animations: Motion01Icon,
  Components: PuzzleIcon,
  Micro: MousePointerClickIcon,
  Backgrounds: Image01Icon
};

const slug = (value: string) => value.replace(/\s+/g, '-').toLowerCase();
const pathOf = (url: string) => {
  try {
    return new URL(url).pathname;
  } catch {
    return url;
  }
};

const categories = CATEGORIES.filter(category => category.name !== 'Get Started');
const shortcuts: Item[] = [
  { name: 'All components', href: '/get-started/index', icon: DashboardSquare01Icon },
  ...categories.map(({ name }) => ({ name, href: `/c/${slug(name)}`, icon: categoryIcons[name] }))
];

const metadataByPath = new Map(Object.values(componentMetadata).map(metadata => [pathOf(metadata.docsUrl), metadata]));

const components: Item[] = categories.flatMap(({ name: category, subcategories }) =>
  subcategories.map(name => {
    const href = `/${slug(category)}/${slug(name)}`;
    const metadata = metadataByPath.get(href);
    return {
      name,
      href,
      category,
      description: metadata?.description,
      tags: metadata?.tags,
      icon: categoryIcons[category]
    };
  })
);

function searchComponents(query: string) {
  const results: Item[] = [];
  for (const item of components) {
    const match = rankComponentSearch(item, query);
    if (match)
      results.push({ ...item, context: getComponentMatchLabel(item.category ?? '', match.type), score: match.score });
  }
  return results.sort((a, b) => (b.score ?? 0) - (a.score ?? 0) || a.name.localeCompare(b.name)).slice(0, 8);
}

function getGroups(query: string, history: string[]): Group[] {
  if (!query) {
    const recents = history
      .map(href => components.find(item => item.href === href))
      .filter((item): item is Item => Boolean(item));
    return [
      { title: 'Recent', items: recents },
      { title: 'Jump to', items: shortcuts, grid: true }
    ];
  }
  return [{ title: 'Vue Bits', items: searchComponents(query) }];
}

const { closeSearch } = useSearch();
const router = useRouter();

const savedHistory = readPreference<unknown>(RECENTS_KEY, []);
const history: string[] = Array.isArray(savedHistory)
  ? savedHistory.filter((href): href is string => typeof href === 'string').slice(0, MAX_RECENTS)
  : [];

const input = ref('');
const selectedHref = ref<string | null>(null);
const dialogRef = ref<HTMLDialogElement | null>(null);
const resultsRef = ref<HTMLDivElement | null>(null);
const inputRef = ref<HTMLInputElement | null>(null);

const query = computed(() => input.value.trim());
const groups = computed(() => getGroups(query.value, history));
const rows = computed(() => groups.value.flatMap(group => group.items));
const selected = computed(() =>
  Math.max(
    0,
    rows.value.findIndex(item => item.href === selectedHref.value)
  )
);
const active = computed(() => rows.value[selected.value]);
const highlight = computed(() => {
  const tokens = query.value.match(/[a-z0-9]+/gi);
  return tokens ? new RegExp(`(${tokens.join('|')})`, 'gi') : null;
});

let previousOverflow = '';

onMounted(() => {
  previousOverflow = document.body.style.overflow;
  document.body.style.overflow = 'hidden';
  dialogRef.value?.showModal();
  inputRef.value?.focus({ preventScroll: true });
});

onBeforeUnmount(() => {
  dialogRef.value?.close();
  document.body.style.overflow = previousOverflow;
});

function resetSelection() {
  selectedHref.value = null;
  if (resultsRef.value) resultsRef.value.scrollTop = 0;
}

function clear() {
  input.value = '';
  resetSelection();
  inputRef.value?.focus();
}

function onInput(event: Event) {
  input.value = (event.target as HTMLInputElement).value;
  resetSelection();
}

function select(item: Item) {
  if (!shortcuts.includes(item)) {
    savePreference(RECENTS_KEY, [item.href, ...history.filter(href => href !== item.href)].slice(0, MAX_RECENTS));
  }
  router.push(item.href);
  closeSearch();
}

function onBackdropClick(event: MouseEvent) {
  if (event.target === event.currentTarget) closeSearch();
}

function onPointerMove(event: PointerEvent, item: Item) {
  if (event.pointerType === 'mouse' && (event.movementX || event.movementY)) selectedHref.value = item.href;
}

function onKeyDown(event: KeyboardEvent) {
  const list = rows.value;
  if (event.isComposing || !list.length) return;
  if (event.key === 'Enter' && active.value) {
    event.preventDefault();
    select(active.value);
  } else if (event.key === 'ArrowDown' || event.key === 'ArrowUp') {
    event.preventDefault();
    const next = (selected.value + (event.key === 'ArrowDown' ? 1 : -1) + list.length) % list.length;
    selectedHref.value = list[next].href;
    const results = resultsRef.value;
    if (!results) return;
    if (next === 0) results.scrollTop = 0;
    else
      results
        .querySelector(`#search-result-${next}`)
        ?.scrollIntoView({ block: 'nearest', behavior: 'instant' as ScrollBehavior });
  }
}
</script>

<style>
.search-backdrop {
  position: fixed;
  inset: 0;
  width: 100%;
  max-width: none;
  height: 100dvh;
  max-height: none;
  margin: 0;
  padding: min(15dvh, 156px) 12px 12px;
  background: transparent;
  color: var(--text-primary);
  border: none;
  overflow: hidden;
}

.search-backdrop::backdrop {
  background: rgb(0 0 0 / 0.55);
  -webkit-backdrop-filter: blur(3px);
  backdrop-filter: blur(3px);
  animation: search-fade-in 160ms ease-out;
}

.search-dialog {
  --search-highlight: #93c5fd;
  --search-selected: rgb(255 255 255 / 0.06);
  --search-tile: rgb(255 255 255 / 0.05);
  --search-tile-active: rgb(255 255 255 / 0.09);
  --search-muted: var(--text-muted);
  display: flex;
  flex-direction: column;
  width: min(100%, 596px);
  max-height: 100%;
  margin: 0 auto;
  padding: 6px 6px 0;
  border-radius: 24px;
  background: var(--bg-card);
  color: var(--text-primary);
  box-shadow: 0 40px 100px -24px rgb(0 0 0 / 0.9);
  font-family: 'Geist', sans-serif;
  text-align: left;
  transform-origin: 50% 0;
  animation: search-rise 240ms var(--ease-out);
}

.search-input-row,
.search-footer {
  display: flex;
  align-items: center;
  flex: none;
  color: var(--search-muted);
  padding-inline: 14px;
}

.search-input-row {
  height: 48px;
  gap: 12px;
  padding-right: 8px;
}

.search-dialog .search-input {
  flex: 1;
  height: 100%;
  min-width: 0;
  padding: 0;
  font: inherit;
  font-size: 15px;
  letter-spacing: -0.02em;
  color: var(--text-primary);
  background: transparent;
  border: 0;
  outline: none;
  caret-color: #3b82f6;
}
.search-input::placeholder {
  color: var(--text-dimmed);
}

.search-dialog kbd {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  min-width: 20px;
  height: 20px;
  padding-inline: 4px;
  border-radius: 6px;
  background: var(--surface-ghost-hover);
  color: var(--text-muted);
  font:
    500 11px 'Geist',
    sans-serif;
}
.search-dismiss {
  display: grid;
  place-items: center;
  min-width: 30px;
  height: 30px;
  padding-inline: 4px;
  border: 0;
  border-radius: 9px;
  background: none;
  color: inherit;
  cursor: pointer;
}
.search-dismiss kbd {
  padding-inline: 6px;
}
.search-dismiss kbd + svg {
  display: none;
}
.search-dismiss:hover,
.search-no-results button:hover {
  color: var(--text-primary);
  background: var(--search-selected);
}

.search-results {
  min-height: 0;
  max-height: min(58dvh, 440px);
  overflow-y: auto;
  overscroll-behavior: contain;
  scroll-padding: 4px;
  scrollbar-width: thin;
  scrollbar-color: var(--border-primary) transparent;
  padding: 4px;
  border-radius: 18px;
  background: var(--bg-body);
}

.search-group-label {
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 12px 12px 6px;
  font-size: 12px;
  font-weight: 500;
  color: var(--search-muted);
}
.search-results [role='group']:first-child .search-group-label {
  padding-top: 8px;
}

.search-list,
.search-shortcuts {
  display: grid;
  gap: 2px;
  grid-template-columns: minmax(0, 1fr);
}
.search-shortcuts {
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 4px;
  padding: 0 2px 4px;
}

.search-row {
  display: flex;
  align-items: center;
  gap: 12px;
  padding: 6px 12px 6px 6px;
  min-width: 0;
  border-radius: 14px;
  transition: background-color 140ms ease-out;
  cursor: pointer;
}
.search-row[aria-selected='true'] {
  background: var(--search-selected);
}
.search-row-icon {
  display: grid;
  flex: none;
  place-items: center;
  width: 36px;
  height: 36px;
  border-radius: 8px;
  background: var(--search-tile);
  color: var(--search-muted);
  transition:
    background-color 180ms ease,
    color 180ms ease,
    box-shadow 180ms ease;
}
.search-row[aria-selected='true'] .search-row-icon {
  background: var(--search-tile-active);
  color: var(--text-primary);
}
.search-row-text {
  min-width: 0;
  flex: 1;
}
.search-row-title,
.search-row-meta {
  display: block;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
}
.search-row-title {
  font-size: 14px;
  line-height: 20px;
  font-weight: 500;
  letter-spacing: -0.02em;
}
.search-row-title mark {
  background: transparent;
  color: var(--search-highlight);
}
.search-row-meta {
  font-size: 12.5px;
  line-height: 18px;
  color: var(--search-muted);
}
.search-row-trail {
  color: var(--text-muted);
  opacity: 0;
  transform: translateX(-6px);
  transition:
    opacity 180ms ease,
    transform 180ms var(--ease-out);
}
.search-row[aria-selected='true'] .search-row-trail {
  opacity: 1;
  transform: none;
}

.search-no-results {
  display: flex;
  align-items: center;
  flex-direction: column;
  gap: 16px;
  padding: 42px 24px;
  font-size: 14px;
  text-align: center;
  color: var(--text-muted);
  overflow-wrap: anywhere;
}
.search-no-results .search-row-icon {
  width: 44px;
  height: 44px;
  border-radius: 12px;
}
.search-no-results strong {
  font-weight: 500;
  color: var(--text-primary);
}
.search-no-results button {
  height: 32px;
  padding-inline: 12px;
  border-radius: 10px;
  font-size: 13px;
  color: var(--text-primary);
  background: var(--surface-ghost);
  cursor: pointer;
}

.search-footer {
  gap: 16px;
  height: 40px;
  font-size: 12px;
}
.search-hints,
.search-hints span {
  display: flex;
  align-items: center;
}
.search-hints {
  gap: 16px;
  margin-right: auto;
}
.search-hints span {
  gap: 6px;
}
.search-footer [role='status'] {
  font-variant-numeric: tabular-nums;
}
.search-dialog button:focus-visible {
  outline: var(--focus-ring);
  outline-offset: 2px;
}

:root[data-theme='light'] .search-backdrop::backdrop {
  background: rgb(0 0 0 / 0.2);
}
:root[data-theme='light'] .search-dialog {
  --search-highlight: #1d4ed8;
  --search-selected: rgb(22 24 22 / 0.05);
  --search-tile: rgb(22 24 22 / 0.04);
  --search-tile-active: var(--bg-body);
  box-shadow:
    var(--shadow-frame),
    0 32px 80px -24px rgb(0 0 0 / 0.28);
}
:root[data-theme='light'] .search-dialog kbd {
  background: var(--bg-body);
  box-shadow: var(--shadow-control);
}
:root[data-theme='light'] .search-results {
  box-shadow: var(--shadow-control);
}
:root[data-theme='light'] .search-row[aria-selected='true'] .search-row-icon {
  box-shadow: var(--tool-raised-shadow);
}

@keyframes search-fade-in {
  from {
    opacity: 0;
  }
}
@keyframes search-rise {
  from {
    opacity: 0;
    transform: translateY(-8px) scale(0.97);
  }
}
@media (max-width: 639px) {
  .search-backdrop {
    padding-top: min(10dvh, 72px);
  }
  .search-dialog .search-input {
    font-size: 16px;
  }
  .search-dismiss kbd {
    display: none;
  }
  .search-dismiss kbd + svg {
    display: block;
  }
  .search-shortcuts {
    grid-template-columns: minmax(0, 1fr);
    gap: 2px;
    padding-inline: 0;
  }
  .search-hints {
    display: none;
  }
}
@media (max-height: 480px) {
  .search-backdrop {
    padding-top: 12px;
  }
}
@media (prefers-reduced-motion: reduce) {
  .search-backdrop::backdrop,
  .search-dialog {
    animation: none;
  }
  .search-dialog * {
    transition: none;
  }
}
</style>
