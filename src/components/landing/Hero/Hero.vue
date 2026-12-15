<script setup lang="ts">
import { ArrowUpRight01Icon } from '@hugeicons/core-free-icons';
import { HugeiconsIcon } from '@hugeicons/vue';
import { useAdaptiveQuality } from '@/composables/useAdaptiveQuality';
import { useInView } from '@/composables/useInView';
import { useReducedMotion } from '@/composables/useReducedMotion';
import { useColorMode } from '@/composables/useTheme';
import { LOOK, PRESET_OPTIONS, presetProps } from './gradientLook';
import { computed, onMounted, ref, shallowRef, watch } from 'vue';
import HeroCopyCommand from './HeroCopyCommand.vue';
import HeroDots from './HeroDots.vue';
import HeroIntro from './HeroIntro.vue';
import HeroTerminal from './HeroTerminal.vue';
import HeroWindow from './HeroWindow.vue';
import LandingWaves from './LandingWaves.vue';
import ScrubColor from './ScrubColor.vue';
import ScrubNumber, { type ScrubField } from './ScrubNumber.vue';
import type { Values } from './heroUtils';
import './HeroFrame.css';

type Option = { value: string; label: string };
type ColorField = { name: string; type: 'color'; label: string };
type Field = ColorField | (ScrubField & { type?: undefined });
type Segment =
  { t: 'text'; text: string; c?: string } | { t: 'color'; field: ColorField } | { t: 'number'; field: ScrubField };

const ORDER = ['ocean', 'dune', 'dusk', 'silk', 'aurora'];
const OPTIONS = ORDER.map(value => (PRESET_OPTIONS as Option[]).find(option => option.value === value)).filter(
  (option): option is Option => Boolean(option)
);
const FIRST = 'dusk';
const STAGE = { tilt: 40 };
const INSTALL = 'npx jsrepo add https://vue-bits.dev/r/GradientWaves';
const OUTPUT = ['✔ Checking registry.', '✔ Created 1 file.'];
const FIELDS: Field[] = [
  { name: 'waveColor', type: 'color', label: 'Wave color' },
  { name: 'amplitude', min: 0, max: 5, step: 0.05, label: 'Amplitude' },
  { name: 'swell', min: 0, max: 40, step: 0.5, label: 'Swell' },
  { name: 'lightAngle', min: -180, max: 180, step: 1, label: 'Light angle' },
  { name: 'speed', min: 0, max: 1.5, step: 0.01, label: 'Speed' }
];
const HINTS = ['amplitude', 'swell'];
const SWATCHES = {
  dark: ['#fb923c', '#fca5a5', '#7cff67', '#38bdf8', '#34d399', '#fde68a', '#e5e5e5'],
  light: ['#fb923c', '#f87171', '#1f9d45', '#38bdf8', '#34d399', '#facc15', '#a3a3a3']
};
const CYCLE_MS = 6000;
const DOCS_PATH = '/backgrounds/gradient-waves';

const kebab = (name: string) => name.replace(/[A-Z]/g, letter => `-${letter.toLowerCase()}`);

const CODE: Segment[][] = [
  [
    { t: 'text', text: '<', c: 'lh-punc' },
    { t: 'text', text: 'script', c: 'lh-kw' },
    { t: 'text', text: ' ' },
    { t: 'text', text: 'setup', c: 'lh-attr' },
    { t: 'text', text: '>', c: 'lh-punc' }
  ],
  [
    { t: 'text', text: 'import', c: 'lh-kw' },
    { t: 'text', text: ' GradientWaves ' },
    { t: 'text', text: 'from', c: 'lh-kw' },
    { t: 'text', text: ' ' },
    { t: 'text', text: "'./GradientWaves.vue'", c: 'lh-str' },
    { t: 'text', text: ';' }
  ],
  [
    { t: 'text', text: '</', c: 'lh-punc' },
    { t: 'text', text: 'script', c: 'lh-kw' },
    { t: 'text', text: '>', c: 'lh-punc' }
  ],
  [{ t: 'text', text: ' ' }],
  [
    { t: 'text', text: '<', c: 'lh-punc' },
    { t: 'text', text: 'template', c: 'lh-kw' },
    { t: 'text', text: '>', c: 'lh-punc' }
  ],
  [{ t: 'text', text: '  <GradientWaves' }],
  ...FIELDS.map((field): Segment[] =>
    field.type === 'color'
      ? [
          { t: 'text', text: '    ' },
          { t: 'text', text: kebab(field.name), c: 'lh-attr' },
          { t: 'text', text: '=', c: 'lh-punc' },
          { t: 'color', field }
        ]
      : [
          { t: 'text', text: '    ' },
          { t: 'text', text: `:${kebab(field.name)}`, c: 'lh-attr' },
          { t: 'text', text: '="', c: 'lh-punc' },
          { t: 'number', field },
          { t: 'text', text: '"', c: 'lh-punc' }
        ]
  ),
  [{ t: 'text', text: '  />' }],
  [
    { t: 'text', text: '</', c: 'lh-punc' },
    { t: 'text', text: 'template', c: 'lh-kw' },
    { t: 'text', text: '>', c: 'lh-punc' }
  ]
];

const lookFor = (preset: string, light: boolean): Values => ({
  ...(presetProps(preset, { light, defaults: LOOK }) as Values),
  ...STAGE
});

const buildDocsUrl = (current: Values, defaults: Values) => {
  const params = new URLSearchParams();
  Object.keys(current).forEach(key => {
    if (JSON.stringify(current[key]) === JSON.stringify(defaults[key])) return;
    const value = current[key];
    if (typeof value === 'string' && value.startsWith('#')) params.set(key, value.replace(/^#/, ''));
    else params.set(key, String(value));
  });
  const query = params.toString();
  return query ? `${DOCS_PATH}?${query}` : DOCS_PATH;
};

const { isLight } = useColorMode();
const light = computed(() => isLight.value);

const preset = ref(FIRST);
const edits = shallowRef<Values | null>(null);
const values = computed<Values>(() => ({ ...lookFor(preset.value, light.value), ...edits.value }));
const stageRef = ref<HTMLElement | null>(null);
const visible = useInView(stageRef, '0px');
const hover = typeof window !== 'undefined' && window.matchMedia('(hover: hover) and (pointer: fine)').matches;
const reduced = useReducedMotion();
const step = useAdaptiveQuality(() => visible.value && !reduced.value);
const auto = ref(true);
const hold = ref(false);
const parallax = computed(() => visible.value && hover && !reduced.value && !step.value.lite);

const pick = (value: string) => {
  auto.value = false;
  edits.value = null;
  preset.value = value;
};

const set = (name: string, value: unknown) => {
  auto.value = false;
  edits.value = { ...edits.value, [name]: value };
};

watch(
  () => [auto.value, hold.value, visible.value, preset.value, reduced.value] as const,
  ([isAuto, isHeld, isVisible, current, isReduced], _, onCleanup) => {
    if (!isAuto || isHeld || !isVisible || isReduced) return;
    const timer = window.setTimeout(() => {
      const index = OPTIONS.findIndex(option => option.value === current);
      preset.value = OPTIONS[(index + 1) % OPTIONS.length].value;
    }, CYCLE_MS);
    onCleanup(() => window.clearTimeout(timer));
  },
  { immediate: true }
);

onMounted(() => {
  watch(
    parallax,
    (enabled, _, onCleanup) => {
      const stage = stageRef.value;
      if (!stage || !enabled) return;
      const desktop = window.matchMedia('(min-width: 769px)');
      const layers = Array.from(stage.querySelectorAll<HTMLElement>('[data-depth]'), node => ({
        node,
        x: Number(node.dataset.depth),
        y: Number(node.dataset.depthY ?? node.dataset.depth)
      }));
      let frame = 0;
      let last = 0;
      let x = 0;
      let y = 0;
      let tx = 0;
      let ty = 0;
      const tick = (now: number) => {
        const dt = last ? Math.min(64, now - last) : 16;
        const ease = 1 - Math.exp(-dt / 220);
        x += (tx - x) * ease;
        y += (ty - y) * ease;
        for (const layer of layers) {
          layer.node.style.translate = `${(x * layer.x).toFixed(2)}px ${(y * layer.y).toFixed(2)}px`;
        }
        const moving = Math.abs(tx - x) + Math.abs(ty - y) > 0.002;
        last = moving ? now : 0;
        frame = moving ? requestAnimationFrame(tick) : 0;
      };
      const move = (event: PointerEvent) => {
        if (event.pointerType === 'touch' || !desktop.matches) return;
        tx = event.clientX / window.innerWidth - 0.5;
        ty = event.clientY / window.innerHeight - 0.5;
        if (!frame) frame = requestAnimationFrame(tick);
      };
      window.addEventListener('pointermove', move, { passive: true });
      onCleanup(() => {
        window.removeEventListener('pointermove', move);
        cancelAnimationFrame(frame);
        for (const layer of layers) layer.node.style.translate = '';
      });
    },
    { immediate: true }
  );
});

const presets = computed(() =>
  OPTIONS.map(option => {
    const look = lookFor(option.value, light.value);
    return {
      ...option,
      colors: [look.horizonColor, look.waveColor, look.crestColor] as string[],
      hint: HINTS.map(name => `${name} ${look[name]}`).join(' · ')
    };
  })
);

const activeIndex = computed(() => (edits.value ? -1 : OPTIONS.findIndex(option => option.value === preset.value)));

const docsUrl = computed(() =>
  buildDocsUrl(
    Object.fromEntries(FIELDS.map(field => [field.name, values.value[field.name]]).concat([['tilt', STAGE.tilt]])),
    LOOK as Values
  )
);

const swatches = computed(() => SWATCHES[light.value ? 'light' : 'dark']);
</script>

<template>
  <section class="ln-hero lh" :style="{ '--lh-accent': String(values.waveColor) }">
    <HeroDots :motion="!reduced && !step.lite" :hover="hover" :values="values" />
    <div class="lh-inner">
      <HeroIntro />

      <div ref="stageRef" class="lh-stage">
        <div class="lh-art" data-depth="-12" data-depth-y="-9" aria-hidden="true">
          <LandingWaves
            :key="String(reduced)"
            :values="values"
            :step="step"
            :visible="visible"
            :animate="!edits && !reduced"
          />
        </div>

        <HeroWindow :depth="10" title="Terminal" class="lh-terminal">
          <template #action>
            <HeroCopyCommand :command="INSTALL" button-class="lh-window-action" />
          </template>
          <HeroTerminal :command="INSTALL" :output="OUTPUT" :reduced="reduced" />
        </HeroWindow>

        <HeroWindow :depth="14" title="Hero.vue" class="lh-code">
          <pre class="lh-pre"><code><span
            v-for="(line, li) in CODE"
            :key="li"
            class="lh-line"
          ><template
            v-for="(seg, si) in line"
            :key="si"
          ><ScrubColor
            v-if="seg.t === 'color'"
            :value="String(values[seg.field.name])"
            :label="seg.field.label"
            :swatches="swatches"
            @change="value => set(seg.field.name, value)"
          /><ScrubNumber
            v-else-if="seg.t === 'number'"
            :value="Number(values[seg.field.name])"
            :field="seg.field"
            @change="value => set(seg.field.name, value)"
          /><span
            v-else-if="seg.c"
            :class="seg.c"
          >{{ seg.text }}</span><template
            v-else
          >{{ seg.text }}</template></template></span></code></pre>
        </HeroWindow>

        <HeroWindow
          :depth="22"
          title="Presets"
          class="lh-presets"
          @pointerenter="hold = true"
          @pointerleave="hold = false"
        >
          <div class="lh-preset-list" role="radiogroup" aria-label="Presets">
            <span
              class="lh-preset-thumb"
              aria-hidden="true"
              :data-hidden="activeIndex < 0 ? '' : undefined"
              :style="{ '--i': Math.max(0, activeIndex) }"
            />
            <button
              v-for="option in presets"
              :key="option.value"
              type="button"
              role="radio"
              :aria-checked="!edits && preset === option.value"
              class="lh-preset"
              @click="pick(option.value)"
            >
              <span class="lh-preset-swatches" aria-hidden="true">
                <i v-for="(color, index) in option.colors" :key="`${color}-${index}`" :style="{ background: color }" />
              </span>
              <span class="lh-preset-name">{{ option.label }}</span>
              <span class="lh-preset-hint">{{ option.hint }}</span>
            </button>
          </div>
          <template #status>
            <RouterLink :to="docsUrl" class="lh-studio">
              Open in the docs
              <HugeiconsIcon :icon="ArrowUpRight01Icon" :size="14" :stroke-width="1.8" />
            </RouterLink>
          </template>
        </HeroWindow>
      </div>
    </div>
  </section>
</template>
