/** 按钮视觉层级。primary 只用于页面主操作，danger 只用于破坏性操作。 */
export type ButtonVariant = 'primary' | 'secondary' | 'ghost' | 'danger';

/** 控件密度，对应 28 / 32 / 36px 高度。 */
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
