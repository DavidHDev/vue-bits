import { defineComponent, h, type PropType } from 'vue';
import { MotionConfig as BaseMotionConfig } from 'motion-v';
import { useReducedMotion } from '@/composables/useReducedMotion';

export * from 'motion-v';
export { useReducedMotion };

export const MotionConfig = defineComponent({
  name: 'MotionConfig',
  inheritAttrs: false,
  props: {
    reducedMotion: { type: String as PropType<'user' | 'never' | 'always'>, default: undefined }
  },
  setup(props, { attrs, slots }) {
    const reduced = useReducedMotion();
    return () =>
      h(
        BaseMotionConfig,
        {
          ...attrs,
          reducedMotion: props.reducedMotion === 'user' ? (reduced.value ? 'always' : 'never') : props.reducedMotion
        },
        slots
      );
  }
});
