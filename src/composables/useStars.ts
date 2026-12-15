import { onMounted, onUnmounted, ref } from 'vue';

const REPO_API = 'https://api.github.com/repos/DavidHDev/vue-bits';
const CACHE_KEY = 'github_stars_cache';
const CACHE_DURATION = 24 * 60 * 60 * 1000;
const DEFAULT_STARS = 4700;

const toCount = (value: unknown): number | null => {
  if (typeof value === 'number') return Number.isFinite(value) && value > 0 ? value : null;
  if (typeof value !== 'string') return null;
  const match = value.trim().match(/^([\d.]+)\s*([km])?$/i);
  if (!match) return null;
  const scale = ({ k: 1e3, m: 1e6 } as Record<string, number>)[match[2]?.toLowerCase() ?? ''] || 1;
  return Math.round(Number(match[1]) * scale) || null;
};

const readCache = () => {
  try {
    const { count, timestamp } = JSON.parse(localStorage.getItem(CACHE_KEY) ?? 'null') || {};
    const stars = toCount(count);
    return stars ? { stars, fresh: Date.now() - timestamp < CACHE_DURATION } : null;
  } catch {
    return null;
  }
};

let request: Promise<number | null> | null = null;

const fetchStars = () => {
  request ??= fetch(REPO_API)
    .then(response => response.json())
    .then(data => {
      const stars = toCount(data.stargazers_count);
      if (!stars) return null;
      try {
        localStorage.setItem(CACHE_KEY, JSON.stringify({ count: stars, timestamp: Date.now() }));
      } catch {
        return stars;
      }
      return stars;
    })
    .catch(() => null);
  return request;
};

export const formatStars = (stars: number) => {
  if (stars < 1000) return String(stars);
  return `${(Math.ceil(stars / 100) / 10).toFixed(1).replace(/\.0$/, '')}K`;
};

export function useStars() {
  const stars = ref<number>(typeof window === 'undefined' ? DEFAULT_STARS : (readCache()?.stars ?? DEFAULT_STARS));
  let active = true;

  onMounted(() => {
    if (readCache()?.fresh) return;
    fetchStars().then(count => {
      if (active && count) stars.value = count;
    });
  });

  onUnmounted(() => {
    active = false;
  });

  return stars;
}

export default useStars;
