import type {
  Props as UButtonProps,
  Emits as UButtonEmits,
  Slots as UButtonSlots,
} from './UButton.vue';
import type { UiloComponentDefault } from '@uilo/kit-config';

declare module '@uilo/kit-config' {
  interface UiloComponentDefaults {
    UButton?: UiloComponentDefault<UButtonProps, UButtonEmits, UButtonSlots>;
  }
}
