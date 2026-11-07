<script setup lang="ts">
import { useComponentSize } from '@uilo/kit-config';
import { computed } from 'vue';

import type { Emits, Props, Slots } from './button.types';

const props = withDefaults(defineProps<Props>(), {
  disabled: false,
  loading: false,
  block: false,
  type: 'button',
  variant: 'secondary',
});
const emit = defineEmits<Emits>();

const size = useComponentSize(props, ['sm', 'md', 'lg']);

defineSlots<Slots>();

const classes = computed(() => [
  'u-button',
  `u-button--${props.variant}`,
  `u-button--${size.value}`,
  { 'is-loading': props.loading, 'u-button--block': props.block },
]);
</script>

<template>
  <button
    :type="type"
    :class="classes"
    :disabled="disabled || loading"
    :aria-busy="loading || undefined"
    @click="emit('click', $event)"
  >
    <span v-if="loading" class="u-button__spinner" aria-hidden="true" />
    <span v-if="$slots.icon" class="u-button__icon"><slot name="icon" /></span>
    <slot />
    <span v-if="$slots['icon-right']" class="u-button__icon"><slot name="icon-right" /></span>
  </button>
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
  background-color: var(--uilo-color-state-danger);
  color: var(--uilo-color-text-inverse);
}

.u-button--danger:hover:where(:not(:disabled)) {
  background-color: var(--uilo-color-state-danger-fg);
}

.u-button--danger:active:where(:not(:disabled)) {
  background-color: var(--uilo-color-state-danger-fg);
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
