import { readonly, shallowRef } from 'vue';
import {
  getMotionPreference,
  setMotionPreference,
  subscribeMotion,
  type MotionPreference
} from '@/utils/motionPreference';

const current = shallowRef<MotionPreference>(getMotionPreference());

subscribeMotion(() => {
  current.value = getMotionPreference();
});

export function useMotionPreference() {
  return { motionPreference: readonly(current), setMotionPreference };
}

export default useMotionPreference;
