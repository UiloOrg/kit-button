import { expect, test } from '@playwright/test';
import { captureStep } from '@uilo/test-utils/playwright';

test('button：启用点击与禁用点击拦截', async ({ page }, testInfo) => {
  const errors: string[] = [];
  page.on('pageerror', (error) => errors.push(error.message));
  await page.goto('/?coverage=1');
  const scope = page.locator('#coverage-button');
  await expect(scope.locator('.u-button')).toHaveCount(3);
  await scope.scrollIntoViewIfNeeded();
  await captureStep(page, testInfo, '01-before-click', { selector: '#coverage-button-wrapper' });

  const enabled = scope.locator('#coverage-button-enabled');
  await expect(enabled).toBeVisible();
  await enabled.click();
  await expect(scope.locator('#coverage-button-count')).toHaveText('按钮点击：1');
  await expect(scope.locator('#coverage-button-parent')).toHaveText('冒泡点击：1');
  await captureStep(page, testInfo, '02-enabled-clicked', {
    selector: '#coverage-button-count',
    kind: 'after',
  });

  const disabled = scope.locator('#coverage-button-disabled');
  await disabled.dispatchEvent('click', { bubbles: true, cancelable: true });
  await expect(scope.locator('#coverage-button-count')).toHaveText('按钮点击：1');
  await expect(scope.locator('#coverage-button-parent')).toHaveText('冒泡点击：1');
  await captureStep(page, testInfo, '03-disabled-blocked', {
    selector: '#coverage-button-disabled',
  });

  const link = scope.locator('#coverage-button-link');
  const linkEvent = await link.evaluate((element) => {
    const event = new MouseEvent('click', { bubbles: true, cancelable: true });
    const dispatched = element.dispatchEvent(event);
    return { defaultPrevented: event.defaultPrevented, dispatched };
  });
  expect(linkEvent.defaultPrevented).toBe(true);
  expect(linkEvent.dispatched).toBe(false);
  expect(new URL(page.url()).hash).toBe('');
  await expect(scope.locator('#coverage-button-count')).toHaveText('按钮点击：1');
  await expect(scope.locator('#coverage-button-parent')).toHaveText('冒泡点击：1');
  await captureStep(page, testInfo, '04-disabled-link-blocked', {
    selector: '#coverage-button-link',
  });

  expect(errors).toEqual([]);
});
