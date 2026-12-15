export function preventFocusZoom() {
  if (typeof navigator === 'undefined') return;
  const ios =
    /iP(hone|ad|od)/.test(navigator.userAgent) || (navigator.platform === 'MacIntel' && navigator.maxTouchPoints > 1);
  const viewport = document.querySelector<HTMLMetaElement>('meta[name="viewport"]');
  if (ios && viewport && !viewport.content.includes('maximum-scale')) viewport.content += ', maximum-scale=1';
}
