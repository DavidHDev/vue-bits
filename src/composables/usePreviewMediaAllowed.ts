import { computed, onBeforeUnmount, onMounted, ref } from 'vue';
import { useReducedMotion } from './useReducedMotion';

const DESKTOP_POINTER_QUERY = '(min-width: 968px) and (hover: hover) and (pointer: fine)';

type NetworkInformation = EventTarget & { saveData?: boolean; effectiveType?: string };

const getConnection = () =>
  (navigator as Navigator & { connection?: NetworkInformation }).connection as NetworkInformation | undefined;

const getPreference = (requirePointer: boolean) => {
  if (typeof window === 'undefined') return false;
  const precisePointer = window.matchMedia(DESKTOP_POINTER_QUERY).matches;
  const connection = getConnection();
  const constrained = Boolean(connection?.saveData) || ['slow-2g', '2g'].includes(connection?.effectiveType ?? '');
  return (!requirePointer || precisePointer) && !constrained;
};

export function usePreviewMediaAllowed({ requirePointer = true }: { requirePointer?: boolean } = {}) {
  const reduced = useReducedMotion();
  const allowed = ref(getPreference(requirePointer));
  let pointerQuery: MediaQueryList | null = null;
  const update = () => {
    allowed.value = getPreference(requirePointer);
  };

  onMounted(() => {
    pointerQuery = window.matchMedia(DESKTOP_POINTER_QUERY);
    pointerQuery.addEventListener('change', update);
    getConnection()?.addEventListener?.('change', update);
    update();
  });

  onBeforeUnmount(() => {
    pointerQuery?.removeEventListener('change', update);
    getConnection()?.removeEventListener?.('change', update);
  });

  return computed(() => allowed.value && !reduced.value);
}
