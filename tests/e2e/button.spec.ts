import { expect, test } from '@playwright/test';
import { captureStep } from '@uilo/test-utils/playwright';

test('button：变体、尺寸、加载、禁用与自定义标签', async ({ page }, testInfo) => {
  const errors: string[] = [];
  page.on('pageerror', (error) => errors.push(error.message));
  await page.goto('/');
  await expect(page.locator('#app > *')).not.toHaveCount(0);

  const basic = page.locator('#basic');
  await expect(basic.getByRole('button', { name: '保存', exact: true })).toHaveClass(
    /u-button--primary/,
  );
  await expect(basic.getByRole('button', { name: '取消', exact: true })).toHaveClass(
    /u-button--secondary/,
  );
  await expect(basic.getByRole('button', { name: '稍后', exact: true })).toHaveClass(
    /u-button--ghost/,
  );
  await expect(basic.getByRole('button', { name: '删除', exact: true })).toHaveClass(
    /u-button--danger/,
  );
  await captureStep(page, testInfo, '01-basic');

  const sizes = page.locator('#sizes');
  await expect(sizes.getByRole('button', { name: '小号', exact: true })).toHaveClass(
    /u-button--sm/,
  );
  await expect(sizes.getByRole('button', { name: '中号', exact: true })).toHaveClass(
    /u-button--md/,
  );
  await expect(sizes.getByRole('button', { name: '大号', exact: true })).toHaveClass(
    /u-button--lg/,
  );
  const loading = sizes.getByRole('button', { name: '处理中', exact: true });
  await expect(loading).toBeDisabled();
  await expect(loading).toHaveAttribute('aria-busy', 'true');
  await expect(sizes.getByRole('button', { name: '不可用', exact: true })).toBeDisabled();
  const block = sizes.getByRole('button', { name: '块级按钮', exact: true });
  await expect(block).toHaveClass(/u-button--block/);
  await expect(block).toHaveCSS('width', '360px');
  await captureStep(page, testInfo, '02-sizes');

  const features = page.locator('#features');
  const submit = features.getByRole('button', { name: '提交中', exact: true });
  await expect(submit).toBeDisabled();
  await expect(submit).toHaveAttribute('aria-busy', 'true');
  await expect(submit.locator('.u-button__spinner')).toHaveCount(0);
  await expect(features.getByRole('link', { name: '链接按钮', exact: true })).toHaveAttribute(
    'href',
    '#features',
  );
  const disabledLink = features.getByRole('link', { name: '禁用链接', exact: true });
  await expect(disabledLink).toHaveAttribute('aria-disabled', 'true');
  await expect(disabledLink).toHaveAttribute('tabindex', '-1');
  await expect(disabledLink).toHaveCSS('pointer-events', 'none');
  await captureStep(page, testInfo, '03-features');

  const shapes = page.locator('#shapes');
  await expect(shapes.getByRole('button', { name: '朴素', exact: true })).toHaveClass(/is-plain/);
  await expect(shapes.getByRole('button', { name: '圆角', exact: true })).toHaveClass(/is-round/);
  await expect(shapes.getByRole('button', { name: '虚线', exact: true })).toHaveClass(/is-dashed/);
  await expect(shapes.getByRole('button', { name: '链接', exact: true })).toHaveClass(/is-link/);
  await expect(shapes.getByRole('button', { name: '文字', exact: true })).toHaveClass(/is-text/);
  await expect(shapes.getByRole('button', { name: '搜索', exact: true })).toHaveClass(/is-circle/);
  await captureStep(page, testInfo, '04-shapes');

  expect(errors).toEqual([]);
});
