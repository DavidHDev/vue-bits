import { Blocks, Bot, Box, Component, LayoutTemplate } from 'lucide-vue-next';
import proSummary from './pro-summary.generated.json';

export type ProCountKey = keyof typeof proSummary.counts;

export interface ProShowcaseItem {
  name: string;
  slug: string;
  href: string;
  image: string;
  imageLight?: string;
}

export interface ProMediaItem {
  name: string;
  slug: string;
  href: string;
  media?: { dark?: string; light?: string; poster?: string; animated?: string };
}

export interface ProCategory {
  count: number;
  noun: string;
  path: string;
  pitch?: string;
  items: ProMediaItem[];
}

export interface ProSection {
  slug: string;
  label: string;
  sidebarLabel?: string;
  icon: typeof Component;
  countKey: ProCountKey;
  countNoun: string;
  countLabel: string;
  tagline: string;
  proPath: string;
}

export const PRO_ASSET_BASE: string = proSummary.assets.baseUrl;
export const PRO_COUNTS = proSummary.counts;
export const PRO_LIBRARY_SUMMARY = `${PRO_COUNTS.total.toLocaleString('en-US')} components, marketing blocks, app UI patterns, full templates and agent skills`;
export const PRO_FREE_COUNTS = proSummary.plans.free as Partial<Record<ProCountKey, number>>;
export const PRO_SHOWCASE_ITEMS = proSummary.showcase as Record<string, ProShowcaseItem[]>;
export const PRO_CATEGORIES = proSummary.categories as Record<string, ProCategory>;

export const PRO_PROMO = {
  code: 'JOY40',
  label: '40% off',
  dates: 'until 31 Dec',
  start: new Date('2026-12-01T00:00:00+14:00'),
  end: new Date('2027-01-01T00:00:00-12:00')
};

export const isProPromoActive = () => {
  const now = Date.now();
  return now >= PRO_PROMO.start.getTime() && now < PRO_PROMO.end.getTime();
};

export const PRO_SECTIONS: ProSection[] = [
  {
    slug: 'components',
    label: 'Components',
    icon: Component,
    countKey: 'components',
    countNoun: 'components',
    countLabel: 'animated components',
    tagline: 'Text effects, galleries, shaders and 3D in Tailwind or plain CSS.',
    proPath: '/docs/components'
  },
  {
    slug: 'blocks',
    label: 'Blocks',
    icon: Blocks,
    countKey: 'blocks',
    countNoun: 'blocks',
    countLabel: 'page sections',
    tagline: 'Mix heroes, pricing sections and more in the Landing Builder.',
    proPath: '/docs/blocks'
  },
  {
    slug: 'app-ui',
    label: 'App UI',
    icon: Box,
    countKey: 'appUi',
    countNoun: 'app UI blocks',
    countLabel: 'app UI blocks',
    tagline: 'Dashboards, tables and AI interfaces in two styles, with RTL support.',
    proPath: '/docs/app-ui'
  },
  {
    slug: 'templates',
    label: 'Templates',
    icon: LayoutTemplate,
    countKey: 'templates',
    countNoun: 'templates',
    countLabel: 'full templates',
    tagline: 'Complete sites with source code for both Next.js and Astro.',
    proPath: '/docs/templates'
  },
  {
    slug: 'agent-kit',
    label: 'Agent Kit',
    icon: Bot,
    countKey: 'agentKit',
    countNoun: 'skills, prompts & recipes',
    countLabel: 'Agent Kit items',
    tagline: 'Design skills, page prompts and recipes for your coding agent.',
    proPath: '/docs/agent-kit'
  }
];
