import { describe, expect, it } from 'vitest';

import type { UiloConfig } from '@uilo/kit-config';

import '../src';

describe('componentsDefault 类型提示', () => {
  it('按组件名推断 props 类型', () => {
    const config: Partial<UiloConfig> = {
      componentsDefault: {
        UButton: { props: { variant: 'primary', size: 'lg', block: true } },
      },
    };
    expect(config.componentsDefault?.UButton?.props?.variant).toBe('primary');
  });
});
