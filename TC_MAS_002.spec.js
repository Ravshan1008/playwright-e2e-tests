import { test, expect } from '../fixtures';

test('test', async ({ page }) => {
    test.setTimeout(300000);
    await page.goto('https://ka8rms.bildrlist.com/login?url=%2Fmaster');
    await page.getByRole('textbox', { name: 'Email или Телефон' }).click();
    await page.getByRole('textbox', { name: 'Email или Телефон' }).fill('automation');
    await page.waitForTimeout(5000);
    await page.getByRole('textbox', { name: 'Пароль' }).click();
    await page.getByRole('textbox', { name: 'Пароль' }).fill('123456');
    await page.waitForTimeout(5000);
    await page.getByRole('button', { name: 'Войти' }).click();
    await page.waitForTimeout(5000);
    await page.locator('.column-presentation').nth(1).click();
    await page.waitForTimeout(5000);
    await page.locator('#btn-master-categories').click();
    await page.waitForTimeout(5000);
    // all rows
    const items = page.locator('.categories-list .item');
    const count = await items.count();

    const randomIndex = Math.floor(Math.random() * count);
    const item = items.nth(randomIndex);
    await page.waitForTimeout(5000);
    await item.scrollIntoViewIfNeeded();
    const checkboxes = item.locator('input[type="checkbox"]');
    await page.waitForTimeout(5000);
    await checkboxes.nth(0).check({ force: true });
    await page.waitForTimeout(5000);
    await checkboxes.nth(1).check({ force: true });
    await page.waitForTimeout(5000);
    await page.getByRole('button', { name: 'Сохранить' }).click();
    await page.waitForTimeout(5000);
});