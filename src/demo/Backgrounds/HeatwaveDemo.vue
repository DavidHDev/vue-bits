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
          <Heatwave :key="rerenderKey" v-bind="settings" />
          <BackgroundContent headline="Waves of heat rising from a single point." />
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
            title="Source"
            :options="SOURCE_OPTIONS"
            :model-value="settings.source"
            @update:model-value="
              (value: string | number) => updateProp('source', value as (typeof DEFAULT_PROPS)['source'])
            "
          />
          <PreviewSlider
            title="Tilt"
            :min="-45"
            :max="45"
            :step="1"
            :model-value="settings.tilt"
            @update:model-value="(value: number) => updateProp('tilt', value)"
          />
          <PreviewSlider
            title="Spacing"
            :min="0.4"
            :max="2.5"
            :step="0.05"
            :model-value="settings.spacing"
            @update:model-value="(value: number) => updateProp('spacing', value)"
          />
          <PreviewSlider
            title="Spread"
            :min="0.3"
            :max="4"
            :step="0.05"
            :model-value="settings.spread"
            @update:model-value="(value: number) => updateProp('spread', value)"
          />
          <PreviewSlider
            title="Stretch"
            :min="0.5"
            :max="2"
            :step="0.01"
            :model-value="settings.stretch"
            @update:model-value="(value: number) => updateProp('stretch', value)"
          />
          <PreviewSlider
            title="Sharpness"
            :min="0.3"
            :max="3"
            :step="0.05"
            :model-value="settings.sharpness"
            @update:model-value="(value: number) => updateProp('sharpness', value)"
          />
          <PreviewSlider
            title="Heat"
            :min="0.3"
            :max="2"
            :step="0.05"
            :model-value="settings.heat"
            @update:model-value="(value: number) => updateProp('heat', value)"
          />
          <PreviewSlider
            title="Fill"
            :min="0"
            :max="0.6"
            :step="0.01"
            :model-value="settings.fill"
            @update:model-value="(value: number) => updateProp('fill', value)"
          />
          <PreviewSlider
            title="Haze"
            :min="0"
            :max="1"
            :step="0.01"
            :model-value="settings.haze"
            @update:model-value="(value: number) => updateProp('haze', value)"
          />
          <PreviewSlider
            title="Shimmer"
            :min="0"
            :max="1.5"
            :step="0.05"
            :model-value="settings.shimmer"
            @update:model-value="(value: number) => updateProp('shimmer', value)"
          />
          <PreviewSlider
            title="Speed"
            :min="-2"
            :max="3"
            :step="0.05"
            :model-value="settings.speed"
            @update:model-value="(value: number) => updateProp('speed', value)"
          />
          <PreviewSlider
            title="Grain"
            :min="0"
            :max="0.5"
            :step="0.01"
            :model-value="settings.grain"
            @update:model-value="(value: number) => updateProp('grain', value)"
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
            title="Opacity"
            :min="0"
            :max="1"
            :step="0.01"
            :model-value="settings.opacity"
            @update:model-value="(value: number) => updateProp('opacity', value)"
          />
          <PreviewSlider
            title="Mouse Strength"
            :min="0"
            :max="2"
            :step="0.05"
            :is-disabled="!settings.mouseInteraction"
            :model-value="settings.mouseStrength"
            @update:model-value="(value: number) => updateProp('mouseStrength', value)"
          />
          <PreviewSwitch
            title="Mouse Interaction"
            :model-value="settings.mouseInteraction"
            @update:model-value="(value: boolean) => updateProp('mouseInteraction', value)"
          />
          <PreviewSwitch
            title="Click Wave"
            :is-disabled="!settings.mouseInteraction"
            :model-value="settings.clickWave"
            @update:model-value="(value: boolean) => updateProp('clickWave', value)"
          />
          <PreviewSwitch
            title="Intro"
            :model-value="settings.intro"
            @update:model-value="(value: boolean) => setIntro(value)"
          />
        </Customize>

        <PropTable :data="propData" />
      </template>

      <template #code>
        <CodeExample :code-object="heatwave" component-name="Heatwave" />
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
import { heatwave } from '@/constants/code/Backgrounds/heatwaveCode';
import Heatwave from '@/content/Backgrounds/Heatwave/Heatwave.vue';
import { DEFAULT_PROPS, PRESET_OPTIONS, presetProps } from './presets/Heatwave';

const SOURCE_OPTIONS = [
  { value: 'bottom', label: 'Bottom' },
  { value: 'top', label: 'Top' },
  { value: 'left', label: 'Left' },
  { value: 'right', label: 'Right' },
  { value: 'center', label: 'Center' }
];

const propData: PropRow[] = [
  {
    name: 'colors',
    type: 'string[]',
    default: "['#0f4a32', '#42b883', '#1f9d45', '#c4ffd2', '#7cff67']",
    description: 'Heat colors from the cool edge to the hottest crown, 1 to 8 colors.'
  },
  {
    name: 'backgroundColor',
    type: 'string',
    default: "'transparent'",
    description: 'Fills the canvas with a solid color. Leave it transparent to show the page behind the arcs.'
  },
  {
    name: 'source',
    type: "'bottom' | 'top' | 'left' | 'right' | 'center'",
    default: "'bottom'",
    description: 'Where the waves start. The arcs open away from it.'
  },
  {
    name: 'tilt',
    type: 'number',
    default: '0',
    description: 'Rotates the arcs in degrees.'
  },
  {
    name: 'spacing',
    type: 'number',
    default: '1',
    description: 'Gap between the arcs.'
  },
  {
    name: 'spread',
    type: 'number',
    default: '1',
    description: 'How far the arcs fan out to the sides. High values close them into full rings.'
  },
  {
    name: 'stretch',
    type: 'number',
    default: '1',
    description: 'How wide the arcs are compared to their height.'
  },
  {
    name: 'sharpness',
    type: 'number',
    default: '1',
    description: 'How thin and crisp each arc is.'
  },
  {
    name: 'heat',
    type: 'number',
    default: '1',
    description: 'Overall heat. Higher values push more of each arc toward the hottest color.'
  },
  {
    name: 'fill',
    type: 'number',
    default: '0.3',
    description: 'How much the gaps between the outer arcs stay lit.'
  },
  {
    name: 'haze',
    type: 'number',
    default: '0.25',
    description: 'A faint glow behind the arcs.'
  },
  {
    name: 'shimmer',
    type: 'number',
    default: '0',
    description: 'Rising heat haze that makes the arcs wobble.'
  },
  {
    name: 'speed',
    type: 'number',
    default: '1',
    description: 'How fast the arcs travel outward. Negative values pull them inward.'
  },
  {
    name: 'grain',
    type: 'number',
    default: '0.25',
    description: 'Amount of animated film grain. 0 turns it off.'
  },
  {
    name: 'fade',
    type: 'number',
    default: '0',
    description: 'Fades the edges into the page, from 0 to 1.'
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
    description: 'The arcs grow out of the source when the effect first appears.'
  },
  {
    name: 'mouseInteraction',
    type: 'boolean',
    default: 'true',
    description: 'Arcs near the cursor heat up and bend gently in its wake.'
  },
  {
    name: 'mouseStrength',
    type: 'number',
    default: '1',
    description: 'How strongly the arcs react to the cursor and to clicks.'
  },
  {
    name: 'clickWave',
    type: 'boolean',
    default: 'true',
    description: 'A click sends a wave of heat out from the source and briefly speeds up the arcs.'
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
