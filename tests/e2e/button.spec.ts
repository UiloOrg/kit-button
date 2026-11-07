import { expect, test } from '@playwright/test';
import { captureStep } from '@uilo/test-utils/playwright';

test('button：基础示例渲染', async ({ page }, testInfo) => {
  await page.goto('/');
  await expect(page.getByRole('button', { name: '保存', exact: true })).toBeVisible();
  await captureStep(page, testInfo, '01-entry', {
    selector: 'button:text-is("保存")',
    kind: 'focus',
  });
});
