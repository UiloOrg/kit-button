import { defineUiloConfig } from '@uilo/config/docs';
import { component } from '@uilo/config/rules';

export default defineUiloConfig({
  rules: component,
  docs: {
    package: {
      kind: 'component',
      name: 'UButton',
      slug: 'button',
      siteId: 'kit',
      sitePath: 'components/button',
      category: { 'zh-CN': '基础', 'en-US': 'Basic' },
      readmeBanner: {
        light: './assets/uilo-kit-lockup.svg',
        dark: './assets/uilo-kit-lockup-dark.svg',
        alt: 'Uilo Kit',
        width: 168,
      },
    },
  },
});
