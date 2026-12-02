import { describe, expect, it, vi } from 'vitest';
import { h, markRaw } from 'vue';
import { mount } from '@vue/test-utils';

import { UiloConfigProvider, type UiloConfig } from '@uilo/kit-config';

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

describe('UButton 全局默认配置', () => {
  const mountWithConfig = (config: Partial<UiloConfig>, props: Record<string, unknown> = {}) =>
    mount(UiloConfigProvider, {
      props: { config },
      slots: {
        default: () =>
          h(UButton, props, {
            default: () => '按钮',
          }),
      },
    }).findComponent(UButton);

  it('componentsDefault.UButton.props 覆盖内置默认值', () => {
    const button = mountWithConfig({
      componentsDefault: {
        UButton: { props: { variant: 'primary', size: 'lg', block: true } },
      },
    });
    expect(button.classes()).toEqual(
      expect.arrayContaining(['u-button--primary', 'u-button--lg', 'u-button--block']),
    );
  });

  it('父级显式 props 优先于 componentsDefault', () => {
    const button = mountWithConfig(
      {
        componentsDefault: {
          UButton: { props: { variant: 'danger', block: true } },
        },
      },
      { variant: 'ghost', block: false },
    );
    expect(button.classes()).toContain('u-button--ghost');
    expect(button.classes()).not.toContain('u-button--block');
  });

  it('未设置组件默认尺寸时回退全局 size', () => {
    const button = mountWithConfig({ size: 'sm', componentsDefault: {} });
    expect(button.classes()).toContain('u-button--sm');
  });

  it('默认事件处理器与默认插槽生效，用户监听器继续执行', async () => {
    const globalClick = vi.fn();
    const userClick = vi.fn();
    const wrapper = mount(UiloConfigProvider, {
      props: {
        config: {
          componentsDefault: {
            UButton: { events: { click: globalClick }, slots: { default: () => '默认文案' } },
          },
        },
      },
      slots: { default: () => h(UButton, { onClick: userClick }) },
    });
    const button = wrapper.findComponent(UButton);
    expect(wrapper.text()).toBe('默认文案');
    await button.trigger('click');
    expect(globalClick).toHaveBeenCalledTimes(1);
    expect(userClick).toHaveBeenCalledTimes(1);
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
