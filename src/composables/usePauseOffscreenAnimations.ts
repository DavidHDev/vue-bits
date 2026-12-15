import { onMounted, toValue, watch, type MaybeRefOrGetter } from 'vue';

export function usePauseOffscreenAnimations(
  enabled: MaybeRefOrGetter<boolean> = true,
  selector = '.landing-wrapper section, .landing-wrapper footer'
) {
  onMounted(() => {
    watch(
      () => toValue(enabled),
      (on, _, onCleanup) => {
        if (!on || typeof IntersectionObserver === 'undefined') return;

        const elements = Array.from(document.querySelectorAll(selector));
        if (!elements.length) return;

        const observer = new IntersectionObserver(
          entries => {
            for (const entry of entries) {
              entry.target.classList.toggle('ln-anim-paused', !entry.isIntersecting);
            }
          },
          { rootMargin: '100px' }
        );
        elements.forEach(el => observer.observe(el));

        onCleanup(() => {
          observer.disconnect();
          elements.forEach(el => el.classList.remove('ln-anim-paused'));
        });
      },
      { immediate: true, flush: 'post' }
    );
  });
}
