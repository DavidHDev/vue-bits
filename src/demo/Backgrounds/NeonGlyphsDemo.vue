<template>
  <ComponentPropsProvider
    :props="props"
    :default-props="DEFAULT_PROPS"
    :reset-props="resetProps"
    :has-changes="hasChanges"
    :demo-only-props="['preset']"
  >
    <TabsLayout>
      <template #preview>
        <div class="demo-container relative overflow-hidden" style="height: 500px; padding: 0">
          <NeonGlyphs :key="rerenderKey" v-bind="settings" />
          <BackgroundContent headline="A deep field of neon glyphs, laid out in 3D." />
          <RefreshButton @click="forceRerender" />
        </div>

        <Customize>
          <PreviewColorList
            title="Colors"
            :min="1"
            :max="8"
            :model-value="settings.colors"
            @update:model-value="(value: string[]) => updateProp('colors', value)"
          />
          <PreviewSelect
            title="Preset"
            :options="PRESET_OPTIONS"
            :model-value="props.preset"
            @update:model-value="(value: string | number) => applyPreset(String(value))"
          />
          <PreviewSelect
            title="Characters"
            :options="CHARACTER_OPTIONS"
            :model-value="settings.characters"
            @update:model-value="
              (value: string | number) => updateProp('characters', value as (typeof DEFAULT_PROPS)['characters'])
            "
          />
          <PreviewSlider
            title="Tilt"
            :min="-60"
            :max="75"
            :step="1"
            :model-value="settings.tilt"
            @update:model-value="(value: number) => updateProp('tilt', value)"
          />
          <PreviewSlider
            title="Turn"
            :min="-60"
            :max="60"
            :step="1"
            :model-value="settings.turn"
            @update:model-value="(value: number) => updateProp('turn', value)"
          />
          <PreviewSlider
            title="Rotation"
            :min="-45"
            :max="45"
            :step="1"
            :model-value="settings.rotation"
            @update:model-value="(value: number) => updateProp('rotation', value)"
          />
          <PreviewSlider
            title="Perspective"
            :min="20"
            :max="100"
            :step="1"
            :model-value="settings.perspective"
            @update:model-value="(value: number) => updateProp('perspective', value)"
          />
          <PreviewSlider
            title="Depth"
            :min="1"
            :max="32"
            :step="1"
            :model-value="settings.depth"
            @update:model-value="(value: number) => updateProp('depth', value)"
          />
          <PreviewSlider
            title="Sway"
            :min="0"
            :max="1.5"
            :step="0.05"
            :model-value="settings.sway"
            @update:model-value="(value: number) => updateProp('sway', value)"
          />
          <PreviewSlider
            title="Cell Size"
            :min="10"
            :max="36"
            :step="1"
            :model-value="settings.cellSize"
            @update:model-value="(value: number) => updateProp('cellSize', value)"
          />
          <PreviewSlider
            title="Speed"
            :min="0"
            :max="1"
            :step="0.01"
            :model-value="settings.speed"
            @update:model-value="(value: number) => updateProp('speed', value)"
          />
          <PreviewSlider
            title="Density"
            :min="0.02"
            :max="0.4"
            :step="0.01"
            :model-value="settings.density"
            @update:model-value="(value: number) => updateProp('density', value)"
          />
          <PreviewSlider
            title="Trails"
            :min="0"
            :max="1"
            :step="0.01"
            :model-value="settings.trails"
            @update:model-value="(value: number) => updateProp('trails', value)"
          />
          <PreviewSlider
            title="Glow"
            :min="0"
            :max="1.5"
            :step="0.05"
            :model-value="settings.glow"
            @update:model-value="(value: number) => updateProp('glow', value)"
          />
          <PreviewSlider
            title="Flicker"
            :min="0"
            :max="1"
            :step="0.01"
            :model-value="settings.flicker"
            @update:model-value="(value: number) => updateProp('flicker', value)"
          />
          <PreviewSlider
            title="Scramble"
            :min="0"
            :max="3"
            :step="0.05"
            :model-value="settings.scramble"
            @update:model-value="(value: number) => updateProp('scramble', value)"
          />
          <PreviewSlider
            title="Brightness"
            :min="0.2"
            :max="2"
            :step="0.05"
            :model-value="settings.brightness"
            @update:model-value="(value: number) => updateProp('brightness', value)"
          />
          <PreviewSlider
            title="Fade"
            :min="0"
            :max="1"
            :step="0.01"
            :model-value="settings.fade"
            @update:model-value="(value: number) => updateProp('fade', value)"
          />
          <PreviewSlider
            title="Aberration"
            :min="0"
            :max="1.5"
            :step="0.05"
            :model-value="settings.aberration"
            @update:model-value="(value: number) => updateProp('aberration', value)"
          />
          <PreviewSlider
            title="Variation"
            :min="0"
            :max="20"
            :step="1"
            :model-value="settings.variation"
            @update:model-value="(value: number) => updateProp('variation', value)"
          />
          <PreviewSlider
            title="Opacity"
            :min="0"
            :max="1"
            :step="0.01"
            :model-value="settings.opacity"
            @update:model-value="(value: number) => updateProp('opacity', value)"
          />
          <PreviewSwitch
            title="Mouse Interaction"
            :model-value="settings.mouseInteraction"
            @update:model-value="(value: boolean) => updateProp('mouseInteraction', value)"
          />
          <PreviewSwitch
            title="Burst On Click"
            :model-value="settings.burstOnClick"
            @update:model-value="(value: boolean) => updateProp('burstOnClick', value)"
          />
          <PreviewSwitch
            title="Intro"
            :model-value="settings.intro"
            @update:model-value="(value: boolean) => setIntro(value)"
          />
          <PreviewSwitch
            title="Light Mode"
            :model-value="settings.lightMode"
            @update:model-value="(value: boolean) => updateProp('lightMode', value)"
          />
        </Customize>

        <PropTable :data="propData" />
      </template>

      <template #code>
        <CodeExample :code-object="neonGlyphs" component-name="NeonGlyphs" />
      </template>
    </TabsLayout>
  </ComponentPropsProvider>
</template>

<script setup lang="ts">
import { computed } from 'vue';
import BackgroundContent from '@/components/common/BackgroundContent.vue';
import CodeExample from '@/components/common/CodeExample.vue';
import Customize from '@/components/common/Customize.vue';
import PreviewColorList from '@/components/common/PreviewColorList.vue';
import PreviewSelect from '@/components/common/PreviewSelect.vue';
import PreviewSlider from '@/components/common/PreviewSlider.vue';
import PreviewSwitch from '@/components/common/PreviewSwitch.vue';
import RefreshButton from '@/components/common/RefreshButton.vue';
import TabsLayout from '@/components/common/TabsLayout.vue';
import PropTable, { type PropRow } from '@/components/common/PropTable.vue';
import ComponentPropsProvider from '@/components/context/ComponentPropsProvider.vue';
import { useComponentProps } from '@/composables/useComponentProps';
import { useForceRerender } from '@/composables/useForceRerender';
import { useColorModeValue } from '@/composables/useTheme';
import { neonGlyphs } from '@/constants/code/Backgrounds/neonGlyphsCode';
import NeonGlyphs from '@/content/Backgrounds/NeonGlyphs/NeonGlyphs.vue';
import { DEFAULT_PROPS, LOOK, PRESET_OPTIONS, presetProps } from './presets/NeonGlyphs';

const CHARACTER_OPTIONS = [
  { value: LOOK.characters, label: 'Letters' },
  { value: '0123456789', label: 'Digits' },
  { value: '0123456789ABCDEF', label: 'Hex' },
  { value: '01', label: 'Binary' },
  { value: '#$%&*+=<>?!@/|~^', label: 'Symbols' }
];

const propData: PropRow[] = [
  {
    name: 'colors',
    type: 'string[]',
    default: "['#c4ffd2', '#7cff67', '#66c2a4', '#42b883', '#1f9d45']",
    description: 'Neon colors. Every column and row of glyphs picks one of them, up to 8.'
  },
  {
    name: 'characters',
    type: 'string',
    default: "'ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789#$%&*+=<>?!'",
    description: 'Characters the glyphs are drawn from.'
  },
  {
    name: 'fontFamily',
    type: 'string',
    default: '\'"Geist Mono", ui-monospace, ...\'',
    description: 'Font used to draw the glyphs. A monospace font keeps them aligned in the grid.'
  },
  {
    name: 'cellSize',
    type: 'number',
    default: '16',
    description: 'Size of each glyph cell in pixels, before perspective.'
  },
  {
    name: 'depth',
    type: 'number',
    default: '12',
    description: 'How many layers of glyphs the plane holds. 1 makes it a single flat sheet.'
  },
  {
    name: 'tilt',
    type: 'number',
    default: '25',
    description:
      'How far the top of the plane leans away, in degrees. 0 keeps it flat, around 60 lays it down like a floor.'
  },
  {
    name: 'turn',
    type: 'number',
    default: '0',
    description: 'How far the plane turns to the side, in degrees, like a wall running into the distance.'
  },
  {
    name: 'rotation',
    type: 'number',
    default: '0',
    description: 'Rotation of the glyph grid within the plane, in degrees.'
  },
  {
    name: 'perspective',
    type: 'number',
    default: '60',
    description: 'Field of view in degrees. Higher values exaggerate the depth of a tilted or turned plane.'
  },
  {
    name: 'sway',
    type: 'number',
    default: '0.5',
    description: 'How much the plane slowly sways, so its layers drift past each other.'
  },
  {
    name: 'speed',
    type: 'number',
    default: '0.15',
    description: 'Speed of the floating glyphs.'
  },
  {
    name: 'density',
    type: 'number',
    default: '0.1',
    description: 'Share of the plane filled with glyphs at any moment.'
  },
  {
    name: 'trails',
    type: 'number',
    default: '0.25',
    description: 'Motion blur on the drifting glyphs.'
  },
  {
    name: 'glow',
    type: 'number',
    default: '0.75',
    description: 'Strength of the bloom around the glyphs.'
  },
  {
    name: 'flicker',
    type: 'number',
    default: '0.5',
    description: 'How often glyphs flash white-hot.'
  },
  {
    name: 'scramble',
    type: 'number',
    default: '0.5',
    description: 'How fast the characters change.'
  },
  {
    name: 'brightness',
    type: 'number',
    default: '1',
    description: 'Overall brightness of the glyphs.'
  },
  {
    name: 'fade',
    type: 'number',
    default: '0.75',
    description: 'Fades the edges into the page, splitting the colors slightly as they go.'
  },
  {
    name: 'aberration',
    type: 'number',
    default: '0.5',
    description: 'How far the red and blue split apart toward the faded edges.'
  },
  {
    name: 'variation',
    type: 'number',
    default: '0',
    description: 'Picks a different arrangement of columns, rows and colors.'
  },
  {
    name: 'opacity',
    type: 'number',
    default: '1',
    description: 'Opacity of the whole effect.'
  },
  {
    name: 'intro',
    type: 'boolean',
    default: 'true',
    description: 'Lights the glyphs up from the center outward when the effect first appears.'
  },
  {
    name: 'mouseInteraction',
    type: 'boolean',
    default: 'true',
    description: 'Wakes up scrambling glyphs around the cursor.'
  },
  {
    name: 'burstOnClick',
    type: 'boolean',
    default: 'true',
    description: 'Sends a ring of bright, scrambling glyphs out from wherever you click.'
  },
  {
    name: 'lightMode',
    type: 'boolean',
    default: 'false',
    description: 'Draws the glyphs as colored ink for light backgrounds.'
  },
  {
    name: 'paused',
    type: 'boolean',
    default: 'false',
    description: 'Freezes the animation.'
  },
  {
    name: 'dpr',
    type: 'number',
    default: 'auto',
    description: 'Maximum device pixel ratio, capped at 2.'
  },
  {
    name: 'className',
    type: 'string',
    default: "''",
    description: 'Extra class names for the container.'
  }
];

const { rerenderKey, forceRerender } = useForceRerender();
const { props, defaultProps, updateProp, updateProps, resetProps, hasChanges } = useComponentProps(DEFAULT_PROPS);
const light = useColorModeValue(true, false);

const settings = computed(() => {
  const { preset: _preset, ...rest } = props.value;
  void _preset;
  return rest;
});

const applyPreset = (value: string) => {
  updateProps({ ...presetProps(value, { light: light.value, defaults: defaultProps.value }), preset: value });
};

const setIntro = (value: boolean) => {
  updateProp('intro', value);
  forceRerender();
};
</script>
