<template>
  <ComponentPropsProvider
    :props="props"
    :default-props="DEFAULT_PROPS"
    :reset-props="resetAll"
    :has-changes="hasChanges"
  >
    <TabsLayout>
      <template #preview>
        <div class="demo-container relative overflow-hidden" style="height: 500px; padding: 0">
          <NeonLogo :key="rerenderKey" :src="src" :font-family="FONT" v-bind="props" />
          <RefreshButton @click="forceRerender" />
        </div>

        <Customize>
          <PreviewColorList
            title="Colors"
            :min="2"
            :max="10"
            :model-value="props.colors"
            @update:model-value="(value: string[]) => updateProp('colors', value)"
          />
          <PreviewSelect
            title="Image"
            :options="imageOptions"
            :model-value="image"
            @update:model-value="(value: string | number) => (image = String(value))"
          />
          <div class="scrubber">
            <button type="button" class="scrubber-track scrubber-track--select" @click="inputRef?.click()">
              <span class="scrubber-label">Upload</span>
              <span class="scrubber-select-right">
                <span class="scrubber-value max-w-40 truncate">{{ upload?.name ?? 'SVG or PNG' }}</span>
              </span>
            </button>
            <input
              ref="inputRef"
              type="file"
              accept="image/svg+xml,image/png,image/webp,image/jpeg"
              hidden
              @change="handleFile"
            />
          </div>
          <PreviewInput
            title="Text"
            :maxlength="16"
            :is-disabled="image !== 'text'"
            :model-value="props.text"
            @update:model-value="(value: string) => updateProp('text', value)"
          />
          <PreviewSelect
            title="Idle"
            :options="IDLE_OPTIONS"
            :model-value="props.idle"
            @update:model-value="
              (value: string | number) => updateProp('idle', value as (typeof DEFAULT_PROPS)['idle'])
            "
          />
          <PreviewColorPickerCustom
            title="Base Color"
            :color="props.baseColor"
            @change="(value: string) => updateProp('baseColor', value)"
          />
          <PreviewSlider
            title="Heat"
            :min="0"
            :max="1"
            :step="0.01"
            :model-value="props.heat"
            @update:model-value="(value: number) => updateProp('heat', value)"
          />
          <PreviewSlider
            title="Radius"
            :min="0.5"
            :max="1.8"
            :step="0.01"
            :model-value="props.radius"
            @update:model-value="(value: number) => updateProp('radius', value)"
          />
          <PreviewSlider
            title="Softness"
            :min="0"
            :max="1"
            :step="0.01"
            :model-value="props.softness"
            @update:model-value="(value: number) => updateProp('softness', value)"
          />
          <PreviewSlider
            title="Swell"
            :min="0"
            :max="1.5"
            :step="0.01"
            :model-value="props.swell"
            @update:model-value="(value: number) => updateProp('swell', value)"
          />
          <PreviewSlider
            title="Speed"
            :min="0"
            :max="3"
            :step="0.05"
            :is-disabled="props.idle !== 'drift'"
            :model-value="props.speed"
            @update:model-value="(value: number) => updateProp('speed', value)"
          />
          <PreviewSlider
            title="Scale"
            :min="0.2"
            :max="0.9"
            :step="0.01"
            :model-value="props.scale"
            @update:model-value="(value: number) => updateProp('scale', value)"
          />
          <PreviewSwitch
            title="Ignite On Click"
            :model-value="props.igniteOnClick"
            @update:model-value="(value: boolean) => updateProp('igniteOnClick', value)"
          />
          <PreviewSwitch
            title="Interactive"
            :model-value="props.interactive"
            @update:model-value="(value: boolean) => updateProp('interactive', value)"
          />
          <PreviewSwitch
            title="Intro"
            :model-value="props.intro"
            @update:model-value="(value: boolean) => setIntro(value)"
          />
        </Customize>

        <PropTable :data="propData" />
      </template>

      <template #code>
        <CodeExample :code-object="neonLogo" component-name="NeonLogo" />
      </template>
    </TabsLayout>
  </ComponentPropsProvider>
</template>

<script setup lang="ts">
import { computed, onBeforeUnmount, ref, watch } from 'vue';
import CodeExample from '@/components/common/CodeExample.vue';
import Customize from '@/components/common/Customize.vue';
import PreviewColorList from '@/components/common/PreviewColorList.vue';
import PreviewColorPickerCustom from '@/components/common/PreviewColorPickerCustom.vue';
import PreviewInput from '@/components/common/PreviewInput.vue';
import PreviewSelect from '@/components/common/PreviewSelect.vue';
import PreviewSlider from '@/components/common/PreviewSlider.vue';
import PreviewSwitch from '@/components/common/PreviewSwitch.vue';
import RefreshButton from '@/components/common/RefreshButton.vue';
import TabsLayout from '@/components/common/TabsLayout.vue';
import PropTable, { type PropRow } from '@/components/common/PropTable.vue';
import ComponentPropsProvider from '@/components/context/ComponentPropsProvider.vue';
import { useComponentProps } from '@/composables/useComponentProps';
import { useForceRerender } from '@/composables/useForceRerender';
import { neonLogo } from '@/constants/code/Animations/neonLogoCode';
import NeonLogo from '@/content/Animations/NeonLogo/NeonLogo.vue';
import apple from '@/assets/logos/apple.svg';
import openai from '@/assets/logos/openai.svg';
import tesla from '@/assets/logos/tesla.svg';
import viceCity from '@/assets/logos/vice-city.webp';
import logo from '@/assets/logos/vue-bits-logo-small.svg';
import wordmark from '@/assets/logos/vue-bits-logo.svg';

const LOGOS = { viceCity, logo, wordmark, apple, tesla, openai };

const FONT = 'Geist, system-ui, sans-serif';

const IDLE_OPTIONS = [
  { value: 'drift', label: 'Drift' },
  { value: 'lit', label: 'Lit' },
  { value: 'none', label: 'None' }
];

const DEFAULT_PROPS = {
  text: 'Miami',
  colors: ['#e6ffe9', '#a0ffbc', '#7cff67', '#c4ffd2', '#66c2a4', '#42b883', '#15803d', '#06210f'],
  baseColor: '#42b883',
  scale: 0.7,
  heat: 0.5,
  radius: 1.5,
  softness: 0.25,
  swell: 0.1,
  idle: 'drift' as 'drift' | 'lit' | 'none',
  speed: 2,
  igniteOnClick: true,
  interactive: true,
  intro: true
};

const propData: PropRow[] = [
  {
    name: 'src',
    type: 'string',
    default: 'undefined',
    description:
      'Any image URL. SVGs and transparent PNGs are read by their alpha, opaque images by keying out their backdrop color. When set, it replaces the text.'
  },
  { name: 'text', type: 'string', default: "'NEON'", description: 'Word to draw when no src is given.' },
  {
    name: 'fontFamily',
    type: 'string',
    default: "'Inter, system-ui, sans-serif'",
    description: 'Font for the text. It is loaded before the first frame when it is available on the page.'
  },
  { name: 'fontWeight', type: 'number', default: '500', description: 'Weight of the text.' },
  {
    name: 'scale',
    type: 'number',
    default: '0.7',
    description: 'Size of the logo as a fraction of the container. The glow reaches a little past it.'
  },
  {
    name: 'baseColor',
    type: 'string',
    default: "'#42b883'",
    description: 'Flat color the logo rests in wherever the heat is not showing.'
  },
  {
    name: 'colors',
    type: 'string[]',
    default: "['#e6ffe9', '#a0ffbc', ..., '#06210f']",
    description: 'Heat map colors, from the glowing rim to the dark core of every stroke.'
  },
  {
    name: 'heat',
    type: 'number',
    default: '0.5',
    description: 'How strongly the heat opens up under the cursor, thinning the strokes as if they were melting.'
  },
  { name: 'radius', type: 'number', default: '1.5', description: 'Size of the hot area around the cursor.' },
  {
    name: 'softness',
    type: 'number',
    default: '0.25',
    description: 'How soft the edges are. Higher values let nearby strokes run together.'
  },
  {
    name: 'swell',
    type: 'number',
    default: '0.1',
    description: 'How much the strokes swell and merge where the heat is.'
  },
  {
    name: 'idle',
    type: "'drift' | 'lit' | 'none'",
    default: "'drift'",
    description:
      'What happens when the cursor is away. Drift sends a slow hot spot wandering over the logo, lit keeps the whole heat map showing, none rests in the base color.'
  },
  { name: 'speed', type: 'number', default: '2', description: 'Speed of the drifting hot spot.' },
  {
    name: 'igniteOnClick',
    type: 'boolean',
    default: 'true',
    description: 'A click sends a wave of heat across the logo, followed by a wave that cools it back down.'
  },
  {
    name: 'interactive',
    type: 'boolean',
    default: 'true',
    description: 'Lets the cursor reveal the heat map.'
  },
  {
    name: 'intro',
    type: 'boolean',
    default: 'true',
    description: 'Melts the logo in when it first appears. A new logo or word always melts in.'
  },
  { name: 'opacity', type: 'number', default: '1', description: 'Opacity of the whole effect.' },
  { name: 'dpr', type: 'number', default: 'auto', description: 'Maximum device pixel ratio, capped at 2.' },
  { name: 'className', type: 'string', default: "''", description: 'Extra class names for the container.' }
];

const { rerenderKey, forceRerender } = useForceRerender();
const { props, updateProp, resetProps, hasChanges } = useComponentProps(DEFAULT_PROPS);

const image = ref('viceCity');
const upload = ref<{ url: string; name: string } | null>(null);
const inputRef = ref<HTMLInputElement | null>(null);

watch(upload, (current, _, onCleanup) => {
  if (current) onCleanup(() => URL.revokeObjectURL(current.url));
});
onBeforeUnmount(() => {
  if (upload.value) URL.revokeObjectURL(upload.value.url);
});

const handleFile = (event: Event) => {
  const input = event.target as HTMLInputElement;
  const file = input.files?.[0];
  input.value = '';
  if (!file) return;
  upload.value = { url: URL.createObjectURL(file), name: file.name };
  image.value = 'upload';
};

const imageOptions = computed(() => [
  { label: 'Vice City', value: 'viceCity' },
  { label: 'Vue Bits', value: 'logo' },
  { label: 'Vue Bits Full', value: 'wordmark' },
  { label: 'Apple', value: 'apple' },
  { label: 'Tesla', value: 'tesla' },
  { label: 'OpenAI', value: 'openai' },
  { label: 'Text', value: 'text' },
  ...(upload.value ? [{ label: 'Your upload', value: 'upload' }] : [])
]);

const src = computed(() => {
  if (image.value === 'upload' && upload.value) return upload.value.url;
  return image.value === 'text' ? undefined : LOGOS[image.value as keyof typeof LOGOS] || logo;
});

const setIntro = (value: boolean) => {
  updateProp('intro', value);
  forceRerender();
};

const resetAll = () => {
  resetProps();
  image.value = 'viceCity';
};
</script>
