import { describe, expect, it } from 'vitest';
import { mount } from '@vue/test-utils';
import UButton from '../src/UButton.vue';

describe('UButton', () => {
  it('renders slot content and forwards disabled', () => {
    const wrapper = mount(UButton, {
      props: { disabled: true },
      slots: { default: 'Install' },
    });

    expect(wrapper.text()).toBe('Install');
    expect(wrapper.attributes('disabled')).toBeDefined();
  });

  it('applies variant, size and loading state', () => {
    const wrapper = mount(UButton, {
      props: { variant: 'primary', size: 'lg', loading: true },
      slots: { default: 'Install' },
    });

    expect(wrapper.classes()).toEqual(
      expect.arrayContaining(['u-button--primary', 'u-button--lg', 'is-loading']),
    );
    expect(wrapper.attributes('disabled')).toBeDefined();
    expect(wrapper.attributes('aria-busy')).toBe('true');
  });
});
