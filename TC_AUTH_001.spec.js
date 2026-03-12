import { test, expect } from '../fixtures';

test('test', async ({ page }) => {
    test.setTimeout(300000);
    await page.goto('https://www.bildrlist.com/ru');
    await page.getByRole('link', { name: 'Войти' }).click();
    await page.waitForTimeout(5000);
    await page.getByRole('textbox', { name: 'Электронная почта или телефон' }).fill('+998981234567');
    await page.waitForTimeout(5000);
    await page.getByRole('textbox', { name: 'Пароль' }).fill('123456');
    await page.waitForTimeout(5000);
    await page.getByRole('button', { name: 'Войти' }).click();
    await page.waitForTimeout(5000);
    await page.getByRole('link', { name: 'Профиль' }).click();
    await page.waitForTimeout(5000);
});