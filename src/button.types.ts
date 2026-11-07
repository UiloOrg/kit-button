/** 按钮视觉层级。primary 只用于页面主操作，danger 只用于破坏性操作。 */
export type ButtonVariant = 'primary' | 'secondary' | 'ghost' | 'danger';

/** 控件密度，对应 28 / 32 / 36px 高度。 */
export type ButtonSize = 'sm' | 'md' | 'lg';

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
  /**
   * 是否占满父容器宽度，窄屏表单常用。
   * @default false
   */
  block?: boolean;
  /**
   * 原生按钮类型。
   * @default 'button'
   */
  type?: 'button' | 'submit';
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
}
