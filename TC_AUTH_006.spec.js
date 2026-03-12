import { test, expect } from '../fixtures';

test('test', async ({ page }) => {
    test.setTimeout(300000);
    await page.goto('https://www.bildrlist.com/ru');
    await page.getByRole('link', { name: 'Войти' }).click();
    await page.waitForTimeout(5000);
    await page.getByRole('textbox', { name: 'Электронная почта или телефон' }).fill('+998986762435');
    await page.waitForTimeout(5000);
    await page.getByRole('textbox', { name: 'Пароль' }).fill('123456');
    await page.waitForTimeout(5000);
    await page.getByRole('button', { name: 'Войти' }).click();
    await page.waitForTimeout(5000);
    await expect(
        page.getByText('Неправильный логин или пароль', { exact: true })
      ).toBeVisible();
    await page.waitForTimeout(5000);
});