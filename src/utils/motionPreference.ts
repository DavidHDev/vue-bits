export type MotionPreference = 'system' | 'reduced' | 'full';

const STORAGE_KEY = 'vue-bits-motion';
const device = typeof window !== 'undefined' ? window.matchMedia?.('(prefers-reduced-motion: reduce)') : undefined;
const listeners = new Set<() => void>();

const normalize = (value: unknown): MotionPreference => (value === 'reduced' || value === 'full' ? value : 'system');

function readPreference(): MotionPreference {
  try {
    return normalize(window.localStorage.getItem(STORAGE_KEY));
  } catch {
    return 'system';
  }
}

let preference: MotionPreference = typeof window !== 'undefined' ? readPreference() : 'system';

export const getMotionPreference = () => preference;

export const prefersReducedMotion = () =>
  preference === 'system' ? Boolean(device?.matches) : preference === 'reduced';

export const scrollBehavior = (): ScrollBehavior => (prefersReducedMotion() ? 'instant' : 'smooth');

export function subscribeMotion(listener: () => void) {
  listeners.add(listener);
  return () => {
    listeners.delete(listener);
  };
}

function sync() {
  document.documentElement.dataset.vbMotion = prefersReducedMotion() ? 'reduced' : 'full';
  listeners.forEach(listener => listener());
}

function apply(value: MotionPreference) {
  if (preference === value) return;
  preference = value;
  sync();
}

export function setMotionPreference(value: MotionPreference) {
  const next = normalize(value);
  try {
    if (next === 'system') window.localStorage.removeItem(STORAGE_KEY);
    else window.localStorage.setItem(STORAGE_KEY, next);
  } catch {
    apply(next);
    return;
  }
  apply(next);
}

if (typeof window !== 'undefined') {
  device?.addEventListener?.('change', () => {
    if (preference === 'system') sync();
  });
  window.addEventListener('storage', event => {
    if (event.key === STORAGE_KEY || event.key === null) apply(readPreference());
  });
  sync();
}
