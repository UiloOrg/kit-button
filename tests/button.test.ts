import { describe, expect, it } from 'vitest';
import { h, markRaw } from 'vue';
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

  it('applies shape and style modifiers', () => {
    const wrapper = mount(UButton, {
      props: { plain: true, round: true, circle: true, dashed: true, text: true },
    });
    expect(wrapper.classes()).toEqual(
      expect.arrayContaining(['is-plain', 'is-round', 'is-circle', 'is-dashed', 'is-text']),
    );
  });

  it('renders a custom tag and supports reset type', () => {
    const link = mount(UButton, {
      props: { tag: 'a' },
      attrs: { href: '/docs' },
      slots: { default: 'Open' },
    });
    expect(link.element.tagName).toBe('A');
    expect(link.attributes('href')).toBe('/docs');
    expect(link.attributes('type')).toBeUndefined();

    const reset = mount(UButton, { props: { type: 'reset' }, slots: { default: 'Reset' } });
    expect(reset.attributes('type')).toBe('reset');
  });

  it('applies loading size and token color', () => {
    const wrapper = mount(UButton, {
      props: { loading: true, loadingSize: 'lg', loadingColor: 'var(--uilo-color-danger)' },
    });
    const spinner = wrapper.find('.u-button__spinner');
    expect(spinner.classes()).toContain('u-button__spinner--lg');
    expect(spinner.attributes('style')).toContain('--uilo-color-danger');
  });
});

describe('UButton data-driven props', () => {
  it('renders label, loading label and icon components', () => {
    const Icon = markRaw({ render: () => h('svg', { class: 'test-icon' }) });
    const wrapper = mount(UButton, {
      props: { label: '保存', icon: Icon, iconRight: Icon },
    });
    expect(wrapper.text()).toContain('保存');
    expect(wrapper.findAll('.test-icon')).toHaveLength(2);

    const loading = mount(UButton, {
      props: { label: '保存', loading: true, loadingLabel: '提交中' },
    });
    expect(loading.text()).toContain('提交中');
  });

  it('slot content wins over label', () => {
    const wrapper = mount(UButton, { props: { label: '保存' }, slots: { default: '插槽' } });
    expect(wrapper.text()).toBe('插槽');
  });
});

describe('UButton disabled and loading guard', () => {
  it('blocks clicks when disabled', async () => {
    const wrapper = mount(UButton, { props: { disabled: true }, slots: { default: '保存' } });
    await wrapper.trigger('click');
    expect(wrapper.emitted('click')).toBeUndefined();
  });

  it('blocks clicks while loading', async () => {
    const wrapper = mount(UButton, { props: { loading: true }, slots: { default: '保存' } });
    await wrapper.trigger('click');
    expect(wrapper.emitted('click')).toBeUndefined();
  });

  it('marks custom tags disabled and removes them from tab order', () => {
    const wrapper = mount(UButton, {
      props: { tag: 'a', disabled: true },
      attrs: { href: '/docs' },
      slots: { default: '打开' },
    });
    expect(wrapper.classes()).toContain('is-disabled');
    expect(wrapper.attributes('aria-disabled')).toBe('true');
    expect(wrapper.attributes('tabindex')).toBe('-1');
    expect(wrapper.attributes('disabled')).toBeUndefined();
  });

  it('marks custom tags loading and disabled', () => {
    const wrapper = mount(UButton, {
      props: { tag: 'a', loading: true },
      attrs: { href: '/docs' },
      slots: { default: '打开' },
    });
    expect(wrapper.classes()).toEqual(expect.arrayContaining(['is-loading', 'is-disabled']));
    expect(wrapper.attributes('aria-busy')).toBe('true');
    expect(wrapper.attributes('aria-disabled')).toBe('true');
    expect(wrapper.attributes('tabindex')).toBe('-1');
  });

  it('prevents default and propagation on disabled custom tags', async () => {
    const wrapper = mount(UButton, {
      props: { tag: 'a', disabled: true },
      attrs: { href: '/docs' },
      slots: { default: '打开' },
    });
    const event = new MouseEvent('click', { bubbles: true, cancelable: true });
    wrapper.element.dispatchEvent(event);
    expect(event.defaultPrevented).toBe(true);
    expect(wrapper.emitted('click')).toBeUndefined();
  });

  it('emits click for enabled buttons', async () => {
    const wrapper = mount(UButton, { slots: { default: '保存' } });
    await wrapper.trigger('click');
    expect(wrapper.emitted('click')).toHaveLength(1);
  });
});
