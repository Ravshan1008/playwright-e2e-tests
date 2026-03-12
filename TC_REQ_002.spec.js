import { test, expect } from '../fixtures';

test('create service -> edit -> delete', async ({ page }) => {
  test.setTimeout(300000);

  const serviceName = `Testing_${Date.now()}`;

  await page.goto('https://ka8rms.bildrlist.com/login?url=%2Frequest', {
    waitUntil: 'domcontentloaded',
  });

  // Login
  await page.getByRole('textbox', { name: 'Email или Телефон' }).fill('automation');
  await page.getByRole('textbox', { name: 'Пароль' }).fill('123456');

  await page.getByRole('button', { name: 'Войти' }).click();
  await page.waitForLoadState('networkidle');

  // Open actions
  const actionsBtn = page.getByTitle('Действия');
  await expect(actionsBtn).toBeVisible({ timeout: 15000 });
  await actionsBtn.click();

  // Popup
  const popup = page.locator('nav.ui-popup');
  await expect(popup).toBeVisible({ timeout: 15000 });

  await popup.locator('a.request-service-index').click();
  await page.waitForLoadState('networkidle');

  await page.getByRole('link', { name: 'Добавить' }).click();
  await page.waitForLoadState('domcontentloaded');

  await page.getByLabel('Категория').selectOption('884');
  await page.locator('input[name="data[name][ru]"]').fill(serviceName);
  await page.getByRole('textbox', { name: 'Ед. измерения' }).fill('m');
  await page.locator('input[name="data[question][ru]"]').fill(serviceName);

  await page.getByRole('button', { name: 'Создать' }).click();
  await page.waitForLoadState('networkidle');

  await page.getByLabel('Категория').selectOption('884');
  await page.getByText('Найти').click();
  await page.waitForLoadState('networkidle');


  const row = page
    .locator('tr', {
      has: page.locator('td.column-name', { hasText: serviceName }),
    })
    .first();

  await expect(row).toBeVisible({ timeout: 15000 });

  await row.hover();

  const editBtn = row.locator('a.icon-edit');
  await expect(editBtn).toBeVisible({ timeout: 5000 });
  await editBtn.click();

  await page.waitForLoadState('domcontentloaded');

  await page.locator('div.btn-menu[title="Действия"]').click();
  await page.locator('a.request-service-delete').click();
});
