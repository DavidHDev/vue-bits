export const LOOK = {
  colors: ['#0f4a32', '#42b883', '#1f9d45', '#c4ffd2', '#7cff67'],
  source: 'bottom' as 'bottom' | 'top' | 'left' | 'right' | 'center',
  tilt: 0,
  spacing: 1,
  spread: 1,
  stretch: 1,
  sharpness: 1,
  heat: 1,
  fill: 0.3,
  haze: 0.25,
  shimmer: 0,
  speed: 1
};

export const DEFAULT_PROPS = {
  preset: 'classic',
  ...LOOK,
  grain: 0.25,
  fade: 0,
  opacity: 1,
  intro: true,
  mouseInteraction: true,
  mouseStrength: 1,
  clickWave: true
};

export type HeatwaveLook = typeof LOOK;

export const PRESETS: Record<string, Partial<HeatwaveLook>> = {
  classic: {},
  infrared: {
    colors: ['#4a1424', '#b3302c', '#ef7a35', '#ffcf75', '#fff4dc'],
    sharpness: 1.15,
    shimmer: 0.5,
    speed: 0.8
  },
  glacier: {
    colors: ['#1d2b6b', '#2f62c9', '#5fb0f0', '#c9ecff', '#ffffff'],
    source: 'top',
    spacing: 0.85,
    spread: 1.5,
    speed: 0.6
  },
  rings: {
    colors: ['#3d423e', '#a3a8a4', '#fafafa'],
    source: 'center',
    spacing: 1.1,
    spread: 4,
    stretch: 0.68,
    fill: 0,
    haze: 0
  },
  mirage: {
    colors: ['#5a3b1f', '#b07a3c', '#e7c07a', '#fff1d0'],
    spacing: 0.6,
    stretch: 1.4,
    sharpness: 1.6,
    shimmer: 1,
    speed: 0.5
  }
};

const LIGHT_AIR = { fill: 0.15, haze: 0.15 };

export const LIGHT_SWAP: Record<string, Partial<HeatwaveLook>> = {
  classic: { colors: ['#dcfce7', '#a0e6bd', '#42b883', '#15803d', '#5fcf4a'], ...LIGHT_AIR },
  infrared: { colors: ['#f8dcd2', '#f09a6c', '#dd5530', '#a32432', '#f0b13a'], ...LIGHT_AIR },
  glacier: { colors: ['#dde7fb', '#93b6f0', '#4a7fdc', '#2453b8', '#13317f'], ...LIGHT_AIR },
  rings: { colors: ['#e3e6e3', '#a3a8a4', '#252825'] },
  mirage: { colors: ['#f3e4c8', '#d9a75e', '#a8662a', '#6b3b16'], ...LIGHT_AIR }
};

export const PRESET_OPTIONS = [
  { value: 'classic', label: 'Classic' },
  { value: 'infrared', label: 'Infrared' },
  { value: 'glacier', label: 'Glacier' },
  { value: 'rings', label: 'Rings' },
  { value: 'mirage', label: 'Mirage' }
];

export const presetProps = (
  value: string,
  { light = false, defaults = {} }: { light?: boolean; defaults?: Partial<HeatwaveLook> } = {}
) => {
  const base = Object.fromEntries(
    (Object.keys(LOOK) as (keyof HeatwaveLook)[]).map(key => [key, defaults[key] ?? LOOK[key]])
  );
  return {
    ...base,
    ...PRESETS[value],
    ...(light ? LIGHT_SWAP[value] : null)
  };
};
