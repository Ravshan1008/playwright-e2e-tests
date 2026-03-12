import { test, expect } from '../fixtures';

function randomItem(arr) {
  return arr[Math.floor(Math.random() * arr.length)];
}

test('добаление услуг мастера', async ({ page }) => {
    test.setTimeout(300000);
    await page.goto('https://ka8rms.bildrlist.com/login?url=%2Fprice-services');
    await page.waitForTimeout(5000);
    await page.getByRole('textbox', { name: 'Email или Телефон' }).fill('automation');
    await page.waitForTimeout(5000);
    await page.getByRole('textbox', { name: 'Пароль' }).fill('123456');
    await page.waitForTimeout(5000);
    await page.getByRole('button', { name: 'Войти' }).click();
    await page.waitForTimeout(5000);
    await page.getByRole('link', { name: 'Добавить' }).click();
    await page.waitForTimeout(5000);
    // category selection from the Категория dropdown
    const categorySelect = page.locator('#form_data_category_id');
    // collect all non-empty option values
    const values = await categorySelect.locator('option').evaluateAll((options) =>
        options
        .map((o) => o.value)
        .filter((v) => v && v.trim() !== '')
    );

    if (values.length === 0) throw new Error('No category options found');
    await page.waitForTimeout(5000);
    const randomValue = randomItem(values);
    await categorySelect.selectOption(randomValue);
    await page.waitForTimeout(5000);
    await page.getByRole('textbox', { name: 'Наименование *' }).fill('testing');
    await page.waitForTimeout(5000);
    await page.getByRole('button', { name: 'Сохранить' }).click();
    await page.waitForTimeout(5000);
    await page.getByRole('searchbox', { name: 'Быстрый поиск' }).fill('testing');
    await page.waitForTimeout(5000);
    await page.getByRole('searchbox', { name: 'Быстрый поиск' }).press('Enter');
    await page.getByTitle('Найти').click();
    await page.waitForTimeout(5000);
    await page.locator('.column-edit').nth(1).click();
    await page.waitForTimeout(5000);
    await page.getByRole('button', { name: 'Удалить' }).click();
    await page.waitForTimeout(5000);
    await page.getByRole('button', { name: 'Подтвердить' }).click();
    await page.waitForTimeout(5000);
});
