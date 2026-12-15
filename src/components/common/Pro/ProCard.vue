<script setup lang="ts">
import { Copy01Icon, Tick02Icon } from '@hugeicons/core-free-icons';
import { HugeiconsIcon } from '@hugeicons/vue';
import { onBeforeUnmount, ref } from 'vue';
import proLogo from '@/assets/logos/react-bits-pro-logo.svg';
import { isProPromoActive, PRO_LIBRARY_SUMMARY, PRO_PROMO as PROMO } from '@/constants/Pro';
import { proLinkProps } from '@/utils/pro';
import ProCardDither from './ProCardDither.vue';
import ProCardLight from './ProCardLight.vue';

const PLACEMENT = 'right-panel-card';

const link = proLinkProps('/', PLACEMENT);
const promoActive = isProPromoActive();
const offer = `${PROMO.label} lifetime plans ${PROMO.dates}`;
const copied = ref(false);
let timer: ReturnType<typeof setTimeout> | undefined;

const copy = async () => {
  try {
    await navigator.clipboard.writeText(PROMO.code);
  } catch {
    return;
  }
  copied.value = true;
  clearTimeout(timer);
  timer = setTimeout(() => (copied.value = false), 1600);
};

onBeforeUnmount(() => clearTimeout(timer));
</script>

<template>
  <div class="pro-card-link">
    <article class="pro-card">
      <a v-bind="link" class="pro-card-cover" tabindex="-1" aria-hidden="true" />
      <div class="pro-card-preview" aria-hidden="true">
        <ProCardDither class="pro-card-dither" />
        <img class="pro-card-logo" :src="proLogo" alt="" width="144" height="21" />
      </div>

      <div class="pro-card-content">
        <h3 class="pro-card-title">Building with React too? Try React Bits Pro.</h3>
        <p class="pro-card-desc">{{ PRO_LIBRARY_SUMMARY }}.</p>

        <template v-if="promoActive">
          <button
            type="button"
            class="pro-card-promo"
            :title="offer"
            :aria-label="`${offer}. ${copied ? 'Copied' : 'Copy discount code'} ${PROMO.code}`"
            @click="copy"
          >
            <span class="pro-card-promo-text">
              <span class="pro-card-promo-label">{{ PROMO.label }}</span>
              {{ PROMO.dates }}
            </span>
            <span class="pro-card-promo-code">
              {{ PROMO.code }}
              <HugeiconsIcon
                :icon="copied ? Tick02Icon : Copy01Icon"
                :size="14"
                :stroke-width="1.8"
                aria-hidden="true"
              />
            </span>
          </button>
          <span class="pro-card-promo-status" aria-live="polite">
            {{ copied ? 'Discount code copied' : '' }}
          </span>
        </template>

        <a v-bind="link" class="pro-card-cta">
          <ProCardLight />
          <span>Explore React Bits Pro</span>
        </a>
      </div>
    </article>
  </div>
</template>
