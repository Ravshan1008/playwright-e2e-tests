import { test, expect } from '../fixtures';

test('test', async ({ page }) => {
    // timeout 5 minutes for the whole test
  test.setTimeout(300000);
  await page.goto('https://www.bildrlist.com/ru');
  await page.getByRole('link', { name: 'Сервисы', exact: true }).click();
  await page.waitForTimeout(5000);
  await page.getByRole('link', { name: 'Сантехники' }).click();
  await page.waitForTimeout(5000);
  await page.locator('.shorttext-button').click();
  await page.waitForTimeout(5000);
  await page.getByRole('link', { name: 'Подробнее' }).first().click();
  await page.waitForTimeout(5000);
  await page.getByRole('textbox', { name: 'Имя' }).click();
  await page.waitForTimeout(5000);
  await page.getByRole('textbox', { name: 'Имя' }).fill('Test');
  await page.waitForTimeout(5000);
  await page.getByRole('textbox', { name: '+' }).click();
  await page.waitForTimeout(5000);
  await page.getByRole('textbox', { name: 'Ваш город и район' }).click();
  await page.waitForTimeout(5000);
});