<script setup lang="ts">
import { onBeforeUnmount, onMounted, ref, watch } from 'vue';

const props = defineProps<{ asset: string }>();

const host = ref<HTMLElement | null>(null);
let cleanup: (() => void) | null = null;

const mount = (asset: string) => {
  const video = document.createElement('video');
  video.muted = true;
  video.loop = true;
  video.playsInline = true;
  video.tabIndex = -1;
  for (const format of ['mp4', 'webm']) {
    const source = document.createElement('source');
    source.type = `video/${format}`;
    source.src = `${asset}.${format}`;
    video.append(source);
  }

  const canvas = document.createElement('canvas');
  const context = 'requestVideoFrameCallback' in video ? canvas.getContext('2d', { alpha: false }) : null;
  const output = context ? canvas : video;
  host.value?.append(output);
  let frame: number | undefined;
  if (context) {
    const draw = () => {
      if (!canvas.hasAttribute('data-ready')) {
        canvas.width = Math.min(video.videoWidth, Math.ceil(canvas.clientWidth * window.devicePixelRatio));
        canvas.height = Math.round((canvas.width * video.videoHeight) / video.videoWidth);
        canvas.dataset.ready = '';
      }
      context.drawImage(video, 0, 0, canvas.width, canvas.height);
      frame = video.requestVideoFrameCallback(draw);
    };
    frame = video.requestVideoFrameCallback(draw);
  } else {
    video.onplaying = () => (video.dataset.ready = '');
  }
  video.play().catch(() => undefined);

  return () => {
    if (frame !== undefined) video.cancelVideoFrameCallback(frame);
    video.pause();
    video.replaceChildren();
    video.load();
    output.remove();
  };
};

onMounted(() => {
  cleanup = mount(props.asset);
});

watch(
  () => props.asset,
  asset => {
    cleanup?.();
    cleanup = mount(asset);
  }
);

onBeforeUnmount(() => cleanup?.());
</script>

<template>
  <div ref="host" aria-hidden="true" />
</template>
