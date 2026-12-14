import { defineUiloConfig } from '@uilo/config/docs';

export default defineUiloConfig({
  docs: {
    package: {
      kind: 'component',
      name: 'UButton',
      slug: 'button',
      siteId: 'kit',
      sitePath: 'components/button',
      category: { 'zh-CN': '基础', 'en-US': 'Basic' },
      since: '0.1.0',
      readmeBanner: {
        light: './assets/uilo-kit-lockup.svg',
        dark: './assets/uilo-kit-lockup-dark.svg',
        alt: 'Uilo Kit',
        width: 168,
      },
    },
  },
});
