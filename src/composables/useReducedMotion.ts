import { readonly, shallowRef } from 'vue';
import { prefersReducedMotion, subscribeMotion } from '@/utils/motionPreference';

const reduced = shallowRef(prefersReducedMotion());

subscribeMotion(() => {
  reduced.value = prefersReducedMotion();
});

export function useReducedMotion() {
  return readonly(reduced);
}

export default useReducedMotion;
