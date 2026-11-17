<script setup lang="ts">
import { resolveSize, useUiloConfig } from '@uilo/kit-config';
import { computed, inject } from 'vue';

import { BUTTON_GROUP_KEY } from './group';

import type { Emits, Props, Slots } from './button.types';

const props = withDefaults(defineProps<Props>(), {
  disabled: false,
  loading: false,
  block: false,
  type: 'button',
  plain: false,
  link: false,
  text: false,
  round: false,
  circle: false,
  dashed: false,
  autofocus: false,
  tag: 'button',
});
const emit = defineEmits<Emits>();

const config = useUiloConfig();
const group = inject(BUTTON_GROUP_KEY, null);

const size = computed(() =>
  resolveSize(props.size ?? group?.size.value ?? config.value.size, ['sm', 'md', 'lg'] as const),
);
const variant = computed(() => props.variant ?? group?.variant.value ?? 'secondary');

defineSlots<Slots>();

const classes = computed(() => [
  'u-button',
  `u-button--${variant.value}`,
  `u-button--${size.value}`,
  {
    'is-loading': props.loading,
    'u-button--block': props.block,
    'is-plain': props.plain,
    'is-link': props.link,
    'is-text': props.text,
    'is-round': props.round,
    'is-circle': props.circle,
    'is-dashed': props.dashed,
  },
]);
</script>

<template>
  <component
    :is="tag"
    :type="tag === 'button' ? type : undefined"
    :class="classes"
    :disabled="tag === 'button' ? disabled || loading : undefined"
    v-bind="{
      ...(autofocus ? { autofocus: true } : {}),
      ...(loading ? { 'aria-busy': 'true' } : {}),
    }"
    @click="emit('click', $event)"
  >
    <span v-if="loading" class="u-button__loading" aria-hidden="true">
      <slot name="loading">
        <component :is="loadingIcon" v-if="loadingIcon" />
        <span
          v-else
          class="u-button__spinner"
          :class="loadingSize ? `u-button__spinner--${loadingSize}` : undefined"
          :style="loadingColor ? { borderTopColor: loadingColor } : undefined"
        />
      </slot>
    </span>
    <span v-if="$slots.icon || icon" class="u-button__icon">
      <slot name="icon"><component :is="icon" /></slot>
    </span>
    <slot>{{ loading && loadingLabel ? loadingLabel : label }}</slot>
    <span v-if="$slots['icon-right'] || iconRight" class="u-button__icon">
      <slot name="icon-right"><component :is="iconRight" /></slot>
    </span>
  </component>
</template>

<style scoped>
.u-button {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: var(--uilo-space-2);
  border: 1px solid transparent;
  border-radius: var(--uilo-radius-md);
  font-family: var(--uilo-font-sans);
  font-size: var(--uilo-font-size-13);
  font-weight: var(--uilo-font-weight-medium);
  line-height: var(--uilo-line-height-tight);
  white-space: nowrap;
  cursor: pointer;
  user-select: none;
  transition:
    background-color var(--uilo-duration-fast) var(--uilo-ease-out),
    border-color var(--uilo-duration-fast) var(--uilo-ease-out),
    color var(--uilo-duration-fast) var(--uilo-ease-out);
}

.u-button:focus-visible {
  outline: var(--uilo-focus-ring-width) solid var(--uilo-color-focus-ring);
  outline-offset: var(--uilo-focus-ring-offset);
}

.u-button:disabled {
  cursor: not-allowed;
  opacity: 0.5;
}

.u-button--block {
  width: 100%;
}

.u-button__icon {
  display: inline-flex;
  align-items: center;
}

.u-button--sm {
  height: var(--uilo-control-height-sm);
  padding: 0 var(--uilo-space-3);
}

.u-button--md {
  height: var(--uilo-control-height-md);
  padding: 0 var(--uilo-space-4);
}

.u-button--lg {
  height: var(--uilo-control-height-lg);
  padding: 0 var(--uilo-space-6);
}

.u-button--primary {
  --uilo-button-accent: var(--uilo-color-action-primary);

  background-color: var(--uilo-color-action-primary);
  color: var(--uilo-color-action-primary-fg);
}

.u-button--primary:hover:where(:not(:disabled)) {
  background-color: var(--uilo-color-action-primary-hover);
}

.u-button--primary:active:where(:not(:disabled)) {
  background-color: var(--uilo-color-action-primary-pressed);
}

.u-button--secondary {
  --uilo-button-accent: var(--uilo-color-text-primary);

  background-color: var(--uilo-color-bg-surface);
  border-color: var(--uilo-color-border-default);
  color: var(--uilo-color-text-primary);
}

.u-button--secondary:hover:where(:not(:disabled)) {
  background-color: var(--uilo-color-bg-subtle);
}

.u-button--secondary:active:where(:not(:disabled)) {
  background-color: var(--uilo-color-bg-accent);
}

.u-button--ghost {
  --uilo-button-accent: var(--uilo-color-text-secondary);

  background-color: transparent;
  color: var(--uilo-color-text-secondary);
}

.u-button--ghost:hover:where(:not(:disabled)) {
  background-color: var(--uilo-color-bg-accent);
  color: var(--uilo-color-text-primary);
}

.u-button--ghost:active:where(:not(:disabled)) {
  background-color: var(--uilo-color-bg-subtle);
}

.u-button--danger {
  --uilo-button-accent: var(--uilo-color-state-danger);

  background-color: var(--uilo-color-state-danger);
  color: var(--uilo-color-text-inverse);
}

.u-button--danger:hover:where(:not(:disabled)) {
  background-color: var(--uilo-color-state-danger-fg);
}

.u-button--danger:active:where(:not(:disabled)) {
  background-color: var(--uilo-color-state-danger-fg);
}

.u-button.is-dashed {
  border-style: dashed;
}

.u-button.is-round {
  border-radius: var(--uilo-radius-full);
}

.u-button.is-circle {
  padding: 0;
  border-radius: var(--uilo-radius-full);
}

.u-button--sm.is-circle {
  width: var(--uilo-control-height-sm);
}

.u-button--md.is-circle {
  width: var(--uilo-control-height-md);
}

.u-button--lg.is-circle {
  width: var(--uilo-control-height-lg);
}

.u-button.is-plain {
  border-color: color-mix(in oklch, var(--uilo-button-accent) 35%, transparent);
  background: color-mix(in oklch, var(--uilo-button-accent) 8%, var(--uilo-color-bg-surface));
  color: var(--uilo-button-accent);
}

.u-button.is-plain:hover:where(:not(:disabled)) {
  background: color-mix(in oklch, var(--uilo-button-accent) 14%, var(--uilo-color-bg-surface));
}

.u-button.is-link {
  height: auto;
  padding: 0;
  border-color: transparent;
  background: transparent;
  color: var(--uilo-button-accent);
}

.u-button.is-link:hover:where(:not(:disabled)) {
  background: transparent;
  text-decoration: underline;
}

.u-button.is-text {
  border-color: transparent;
  background: transparent;
  color: var(--uilo-button-accent);
}

.u-button.is-text:hover:where(:not(:disabled)) {
  background: var(--uilo-color-bg-accent);
}

.u-button__loading {
  display: inline-flex;
  align-items: center;
}

.u-button__spinner {
  width: 14px;
  height: 14px;
  border: 2px solid currentcolor;
  border-right-color: transparent;
  border-radius: var(--uilo-radius-full);
  animation: u-button-spin var(--uilo-duration-slow) linear infinite;
}

@keyframes u-button-spin {
  to {
    transform: rotate(360deg);
  }
}
</style>
