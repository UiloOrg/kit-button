import type { ButtonSize, ButtonVariant } from './button.types';
import type { ComputedRef, InjectionKey } from 'vue';

/** 按钮组向下传递的上下文。 */
export interface ButtonGroupContext {
  size: ComputedRef<ButtonSize>;
  variant: ComputedRef<ButtonVariant | undefined>;
}

/** 由 UButtonGroup 提供、UButton 消费。 */
export const BUTTON_GROUP_KEY: InjectionKey<ButtonGroupContext> = Symbol('uilo-button-group');
