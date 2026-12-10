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
          <LineSpiral :key="rerenderKey" v-bind="settings" />
          <BackgroundContent headline="Glowing lines spiraling down an endless tunnel." />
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
            title="Direction"
            :options="DIRECTION_OPTIONS"
            :model-value="settings.direction"
            @update:model-value="
              (value: string | number) => updateProp('direction', value as (typeof DEFAULT_PROPS)['direction'])
            "
          />
          <PreviewSlider
            title="Lines"
            :min="1"
            :max="12"
            :step="1"
            :model-value="settings.lines"
            @update:model-value="(value: number) => updateProp('lines', value)"
          />
          <PreviewSlider
            title="Layers"
            :min="1"
            :max="4"
            :step="1"
            :model-value="settings.layers"
            @update:model-value="(value: number) => updateProp('layers', value)"
          />
          <PreviewSlider
            title="Twist"
            :min="0"
            :max="3"
            :step="0.05"
            :model-value="settings.twist"
            @update:model-value="(value: number) => updateProp('twist', value)"
          />
          <PreviewSlider
            title="Thickness"
            :min="0.2"
            :max="3"
            :step="0.05"
            :model-value="settings.thickness"
            @update:model-value="(value: number) => updateProp('thickness', value)"
          />
          <PreviewSlider
            title="Speed"
            :min="-3"
            :max="3"
            :step="0.05"
            :model-value="settings.speed"
            @update:model-value="(value: number) => updateProp('speed', value)"
          />
          <PreviewSlider
            title="Spin"
            :min="-1"
            :max="1"
            :step="0.01"
            :model-value="settings.spin"
            @update:model-value="(value: number) => updateProp('spin', value)"
          />
          <PreviewSlider
            title="Warp"
            :min="0"
            :max="1.5"
            :step="0.05"
            :model-value="settings.warp"
            @update:model-value="(value: number) => updateProp('warp', value)"
          />
          <PreviewSlider
            title="Streaks"
            :min="0"
            :max="1"
            :step="0.01"
            :model-value="settings.streaks"
            @update:model-value="(value: number) => updateProp('streaks', value)"
          />
          <PreviewSlider
            title="Depth"
            :min="0.3"
            :max="3"
            :step="0.05"
            :model-value="settings.depth"
            @update:model-value="(value: number) => updateProp('depth', value)"
          />
          <PreviewSlider
            title="Blur"
            :min="0"
            :max="1.5"
            :step="0.05"
            :model-value="settings.blur"
            @update:model-value="(value: number) => updateProp('blur', value)"
          />
          <PreviewSlider
            title="Glow"
            :min="0"
            :max="2"
            :step="0.05"
            :model-value="settings.glow"
            @update:model-value="(value: number) => updateProp('glow', value)"
          />
          <PreviewSlider
            title="Brightness"
            :min="0.3"
            :max="3"
            :step="0.05"
            :model-value="settings.brightness"
            @update:model-value="(value: number) => updateProp('brightness', value)"
          />
          <PreviewSlider
            title="Color Spread"
            :min="0"
            :max="4"
            :step="0.05"
            :model-value="settings.colorSpread"
            @update:model-value="(value: number) => updateProp('colorSpread', value)"
          />
          <PreviewSlider
            title="Color Speed"
            :min="-1"
            :max="1"
            :step="0.01"
            :model-value="settings.colorSpeed"
            @update:model-value="(value: number) => updateProp('colorSpeed', value)"
          />
          <PreviewSlider
            title="Grain"
            :min="0"
            :max="0.3"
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
            title="Click Burst"
            :model-value="settings.clickBurst"
            @update:model-value="(value: boolean) => updateProp('clickBurst', value)"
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
        <CodeExample :code-object="lineSpiral" component-name="LineSpiral" />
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
import { lineSpiral } from '@/constants/code/Backgrounds/lineSpiralCode';
import LineSpiral from '@/content/Backgrounds/LineSpiral/LineSpiral.vue';
import { DEFAULT_PROPS, PRESET_OPTIONS, presetProps } from './presets/LineSpiral';

const DIRECTION_OPTIONS = [
  { value: 'clockwise', label: 'Clockwise' },
  { value: 'counterclockwise', label: 'Counterclockwise' }
];

const propData: PropRow[] = [
  {
    name: 'colors',
    type: 'string[]',
    default: "['#f2fff5', '#7cff67', '#42b883']",
    description: 'Line colors. They flow along the lines as the tunnel moves.'
  },
  {
    name: 'colorSpread',
    type: 'number',
    default: '1',
    description: 'How quickly the colors change along the depth of the tunnel.'
  },
  {
    name: 'colorSpeed',
    type: 'number',
    default: '0.15',
    description: 'How fast the colors cycle on their own.'
  },
  {
    name: 'lines',
    type: 'number',
    default: '5',
    description: 'Number of lines in each layer.'
  },
  {
    name: 'layers',
    type: 'number',
    default: '3',
    description: 'Number of line layers at different depths, from 1 to 4. Deeper layers are thinner and dimmer.'
  },
  {
    name: 'twist',
    type: 'number',
    default: '1',
    description: 'How tightly the lines wind around the center.'
  },
  {
    name: 'direction',
    type: "'clockwise' | 'counterclockwise'",
    default: "'clockwise'",
    description: 'Which way the lines curl and turn.'
  },
  {
    name: 'speed',
    type: 'number',
    default: '1',
    description: 'How fast you travel through the tunnel. Negative values travel backwards.'
  },
  {
    name: 'spin',
    type: 'number',
    default: '0.2',
    description: 'Rotation speed of the spiral. Inner layers turn faster than outer ones.'
  },
  {
    name: 'thickness',
    type: 'number',
    default: '1',
    description: 'Line thickness. Lines stay thicker near the edges and thinner toward the center.'
  },
  {
    name: 'warp',
    type: 'number',
    default: '0.5',
    description: 'How much the lines ripple as they wind inward.'
  },
  {
    name: 'streaks',
    type: 'number',
    default: '0.6',
    description: 'Strength of the bright streaks that race along the lines.'
  },
  {
    name: 'depth',
    type: 'number',
    default: '1',
    description: 'How far into the tunnel the lines stay visible before fading out.'
  },
  {
    name: 'blur',
    type: 'number',
    default: '0.35',
    description: 'Softens the lines closest to the viewer, like a shallow depth of field.'
  },
  {
    name: 'glow',
    type: 'number',
    default: '0.6',
    description: 'Strength of the bloom around the brightest lines.'
  },
  {
    name: 'brightness',
    type: 'number',
    default: '1',
    description: 'Overall brightness of the lines.'
  },
  {
    name: 'grain',
    type: 'number',
    default: '0',
    description: 'Amount of film grain.'
  },
  {
    name: 'fade',
    type: 'number',
    default: '0',
    description: 'Fades the edges into the page, from 0 to 1.'
  },
  {
    name: 'variation',
    type: 'number',
    default: '0',
    description: 'Picks a different arrangement of lines, colors and streaks.'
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
    description: 'Lines emerge from the center and rush outward when the effect first appears.'
  },
  {
    name: 'mouseInteraction',
    type: 'boolean',
    default: 'true',
    description: 'Lines near the cursor brighten and gently bend in its wake, then settle back.'
  },
  {
    name: 'mouseStrength',
    type: 'number',
    default: '1',
    description: 'How strongly the lines react to the cursor.'
  },
  {
    name: 'clickBurst',
    type: 'boolean',
    default: 'true',
    description: 'A click sends a wave of light out of the tunnel and briefly speeds everything up.'
  },
  {
    name: 'lightMode',
    type: 'boolean',
    default: 'false',
    description: 'Draws the lines as ink for light backgrounds.'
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
