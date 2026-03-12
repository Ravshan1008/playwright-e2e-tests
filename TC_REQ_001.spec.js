import { test, expect } from '../fixtures';

test('Create service and edit it', async ({ page }) => {
  test.setTimeout(300000);

  const serviceName = `Testing_${Date.now()}`;

  // --- LOGIN ---
  await page.goto('https://ka8rms.bildrlist.com/login?url=%2Frequest', {
    waitUntil: 'domcontentloaded',
  });

  await page.getByRole('textbox', { name: 'Email или Телефон' }).fill('automation');
  await page.getByRole('textbox', { name: 'Пароль' }).fill('123456');
  await page.getByRole('button', { name: 'Войти' }).click();

  await page.waitForLoadState('networkidle');
  await page.waitForTimeout(3000);
  const actionsBtn = page.getByTitle('Действия');
  await page.waitForTimeout(3000);
  await expect(actionsBtn).toBeVisible();
  await actionsBtn.click();

  const popup = page.locator('nav.ui-popup');
  await page.waitForTimeout(3000);
  await expect(popup).toBeVisible();

  await popup.locator('a.request-service-index').click();
  await page.waitForTimeout(3000);
  await page.waitForLoadState('networkidle');
  await page.waitForTimeout(3000);


  await page.getByRole('link', { name: 'Добавить' }).click();
  await page.waitForLoadState('domcontentloaded');
  await page.waitForTimeout(3000);

  await page.getByLabel('Категория').selectOption('884');
  await page.waitForTimeout(3000);
  await page.locator('input[name="data[name][ru]"]').fill(serviceName);
  await page.getByRole('textbox', { name: 'Ед. измерения' }).fill('m');
  await page.waitForTimeout(3000);
  await page.locator('input[name="data[question][ru]"]').fill(serviceName);

  await page.getByRole('button', { name: 'Создать' }).click();
  await page.waitForLoadState('networkidle');
  await page.waitForTimeout(3000);

  await page.getByLabel('Категория').selectOption('884');
  await page.getByText('Найти').click();
  await page.waitForLoadState('networkidle');
  await page.waitForTimeout(3000);

  const row = page
    .locator('tr', {
      has: page.locator('td.column-name', { hasText: serviceName }),
    })
    .first();

  await expect(row).toBeVisible({ timeout: 15000 });
  await page.waitForTimeout(3000);
  await row.hover();
  await page.waitForTimeout(3000);
  const editBtn = row.locator('a.icon-edit');
  await expect(editBtn).toBeVisible();
  await page.waitForTimeout(3000);
  await editBtn.click();
  await page.waitForLoadState('domcontentloaded');
  await page.waitForTimeout(3000);
  await page.locator('div.btn-menu[title="Действия"]').click();
  await page.waitForTimeout(3000);
  await page.locator('a.request-service-delete').click();
  await page.waitForTimeout(3000);

});
