import type { Plugin as PostcssPlugin } from 'postcss';
import type { Plugin } from 'vite';

const QUERY = /(['"])\(prefers-reduced-motion:\s*(reduce|no-preference)\)\1/g;
const SCRIPT_OPEN = /<script\b[^>]*>/;

export const previewMotion: Plugin = {
  name: 'vue-bits-preview-motion',
  enforce: 'pre',
  transform(code, id) {
    if (!id.includes('/src/content/') || !id.endsWith('.vue')) return;

    let output = code;
    if (code.includes('useReducedMotion') || code.includes('MotionConfig')) {
      output = output.replace(/from (['"])motion-v\1/g, "from '@/utils/previewMotion'");
    }

    if (code.includes('prefers-reduced-motion')) {
      const replaced = output.replace(QUERY, (_, _quote, value) =>
        value === 'reduce' ? "(__vbReduced() ? 'all' : 'not all')" : "(__vbReduced() ? 'not all' : 'all')"
      );
      if (replaced !== output && SCRIPT_OPEN.test(replaced)) {
        output = replaced.replace(
          SCRIPT_OPEN,
          tag => `${tag}\nimport { prefersReducedMotion as __vbReduced } from '@/utils/motionPreference';`
        );
      }
    }
    if (output !== code) return output;
  }
};

export const siteMotionStyles: PostcssPlugin = {
  postcssPlugin: 'vue-bits-motion-styles',
  Once(root) {
    root.walkAtRules('media', media => {
      const match = media.params.match(/^\(prefers-reduced-motion:\s*(reduce|no-preference)\)$/);
      if (!match) return;
      const mode = match[1] === 'reduce' ? 'reduced' : 'full';
      media.each(rule => {
        if (rule.type === 'rule') {
          rule.selectors = rule.selectors.map(selector => `:where([data-vb-motion="${mode}"]) ${selector}`);
        }
      });
      media.replaceWith(...(media.nodes ?? []));
    });
  }
};
