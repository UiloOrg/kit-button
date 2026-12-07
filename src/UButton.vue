<script lang="ts">
/**
 * 按钮视觉层级。primary 只用于页面主操作，danger 只用于破坏性操作。
 * @en Button visual hierarchy. Use `primary` only for the main page action and `danger` only for destructive actions.
 */
export type ButtonVariant = 'primary' | 'secondary' | 'ghost' | 'danger';

/**
 * 控件密度，对应 28 / 32 / 36px 高度。
 * @en Control density, corresponding to 28 / 32 / 36px heights.
 */
export type ButtonSize = 'sm' | 'md' | 'lg';

import type { Component } from 'vue';

/** 按钮属性。 */
export interface Props {
  /**
   * 是否禁用交互。
   * @default false
   */
  disabled?: boolean;
  /**
   * 展示加载指示并阻止重复点击。
   * @default false
   */
  loading?: boolean;
  /** 加载指示尺寸。 */
  loadingSize?: 'sm' | 'md' | 'lg';
  /** 加载指示颜色；仅接受 `--uilo-*` token 变量。 */
  loadingColor?: string;
  /**
   * 是否占满父容器宽度，窄屏表单常用。
   * @default false
   */
  block?: boolean;
  /**
   * 原生按钮类型。
   * @default 'button'
   */
  type?: 'button' | 'submit' | 'reset';
  /**
   * 视觉层级。
   * @default 'secondary'
   */
  variant?: ButtonVariant;
  /**
   * 控件高度。
   * @default 'md'
   */
  size?: ButtonSize;
  /**
   * 朴素按钮：浅背景、主题色文字与边框。
   * @default false
   * @en Plain button with tinted background and accent text.
   */
  plain?: boolean;
  /**
   * 链接按钮：无背景与边框，仅主题色文字。
   * @default false
   * @en Link-style button without background or border.
   */
  link?: boolean;
  /**
   * 文字按钮：无背景与边框，悬停显示浅背景。
   * @default false
   * @en Text-style button with a subtle hover background.
   */
  text?: boolean;
  /**
   * 胶囊圆角。
   * @default false
   * @en Fully rounded corners.
   */
  round?: boolean;
  /**
   * 圆形图标按钮，常配合 icon 插槽与 aria-label。
   * @default false
   * @en Circular icon-only button; pair with the icon slot and aria-label.
   */
  circle?: boolean;
  /**
   * 虚线边框。
   * @default false
   * @en Dashed border.
   */
  dashed?: boolean;
  /**
   * 原生 autofocus。
   * @default false
   * @en Native autofocus attribute.
   */
  autofocus?: boolean;
  /**
   * 渲染标签，如 button、a、div。
   * @default 'button'
   * @en Rendered element tag.
   */
  tag?: string;
  /** 按钮文本；未传默认插槽时使用。 */
  label?: string;
  /** 加载态文本；替代 `label` 展示。 */
  loadingLabel?: string;
  /** 左侧图标组件。 */
  icon?: Component;
  /** 右侧图标组件。 */
  iconRight?: Component;
  /** 加载图标组件；未传时使用内置 spinner。 */
  loadingIcon?: Component;
}

/** 按钮事件。 */
export interface Emits {
  /** 点击时触发；禁用或加载态下不触发。 */
  click: [event: MouseEvent];
}

/** 按钮插槽。 */
export interface Slots {
  /** 按钮文本。 */
  default: () => unknown;
  /** 左侧图标。 */
  icon: () => unknown;
  /** 右侧图标。 */
  'icon-right': () => unknown;
  /** 自定义加载指示，默认使用内置 spinner。 */
  loading: () => unknown;
}
</script>

<script setup lang="ts">
import {
  resolveSize,
  useComponentEvents,
  useComponentProps,
  useComponentSlots,
  useUiloConfig,
} from '@uilo/kit-config';
import { computed, inject } from 'vue';

import { BUTTON_GROUP_KEY } from './group';

const rawProps = withDefaults(defineProps<Props>(), {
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
const props = useComponentProps('UButton', rawProps);
const config = useUiloConfig();
const eventDefaults = useComponentEvents('UButton');
const slotDefaults = useComponentSlots('UButton');
const group = inject(BUTTON_GROUP_KEY, null);

const resolvedSize = computed(() =>
  resolveSize(props.size ?? group?.size.value ?? config.value.size, ['sm', 'md', 'lg'] as const),
);
const resolvedVariant = computed(() => props.variant ?? group?.variant.value ?? 'secondary');
const isDisabled = computed(() => props.disabled || props.loading);

defineSlots<Slots>();

const classes = computed(() => [
  'u-button',
  `u-button--${resolvedVariant.value}`,
  `u-button--${resolvedSize.value}`,
  {
    'is-loading': props.loading,
    'is-disabled': isDisabled.value,
    'u-button--block': props.block,
    'is-plain': props.plain,
    'is-link': props.link,
    'is-text': props.text,
    'is-round': props.round,
    'is-circle': props.circle,
    'is-dashed': props.dashed,
  },
]);

const fallbackContent = computed(() => {
  if (props.loading && props.loadingLabel) return props.loadingLabel;
  return props.label || slotDefaults.value?.default?.();
});

const handleClick = (event: MouseEvent): void => {
  if (isDisabled.value) {
    event.preventDefault();
    event.stopPropagation();
    return;
  }
  eventDefaults.value?.click?.(event);
  emit('click', event);
};
</script>

<template>
  <component
    :is="tag"
    :type="tag === 'button' ? type : undefined"
    :class="classes"
    :disabled="tag === 'button' ? isDisabled : undefined"
    v-bind="{
      ...(autofocus ? { autofocus: true } : {}),
      ...(loading ? { 'aria-busy': 'true' } : {}),
      ...(tag !== 'button' && isDisabled ? { 'aria-disabled': 'true', tabindex: -1 } : {}),
    }"
    @click="handleClick"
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
    <slot>{{ fallbackContent }}</slot>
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
  border: var(--uilo-border-width-hairline) solid transparent;
  border-radius: var(--uilo-radius-md);
  font-family: var(--uilo-font-sans);
  font-size: var(--uilo-font-size-13);
  font-weight: var(--uilo-font-weight-medium);
  line-height: var(--uilo-line-height-tight);
  white-space: nowrap;
  min-height: var(--uilo-control-height-touch-min);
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

.u-button:disabled,
.u-button.is-disabled {
  cursor: not-allowed;
  opacity: 0.5;
  pointer-events: none;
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
  width: var(--uilo-size-14);
  height: var(--uilo-size-14);
  border: var(--uilo-border-width-strong) solid currentcolor;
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
