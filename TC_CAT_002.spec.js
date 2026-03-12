import { test, expect } from '../fixtures';


test('test', async ({ page }) => {
    test.setTimeout(300000);
    await page.goto('https://ka8rms.bildrlist.com/login?url=%2Freference%2Fcategory');
    await page.getByRole('textbox', { name: 'Email или Телефон' }).click();
    await page.getByRole('textbox', { name: 'Email или Телефон' }).fill('automation');
    await page.waitForTimeout(5000);
    await page.getByRole('textbox', { name: 'Пароль' }).click();
    await page.getByRole('textbox', { name: 'Пароль' }).fill('123456');
    await page.waitForTimeout(5000);
    await page.getByRole('button', { name: 'Войти' }).click();
    await page.waitForTimeout(5000);
    await page.getByTitle('Действия').click();
    await page.getByRole('link', { name: 'Страны и продвижение' }).click();
    await page.waitForTimeout(5000);
    await page.getByRole('link', { name: 'Добавить' }).click();
    await page.waitForTimeout(5000);
    await page.getByLabel('Категория').selectOption('40');
    await page.waitForTimeout(5000);
    await page.getByLabel('Страна').selectOption('529');
    await page.waitForTimeout(5000);
    await page.getByRole('spinbutton', { name: 'Мин. ставка' }).click();
    await page.getByRole('spinbutton', { name: 'Мин. ставка' }).fill('1');
    await page.waitForTimeout(5000);
    await page.getByRole('spinbutton', { name: 'Макс. ставка' }).click();
    await page.getByRole('spinbutton', { name: 'Макс. ставка' }).fill('2');
    await page.waitForTimeout(5000);
    await page.getByRole('spinbutton', { name: 'Стоимость заявки' }).click();
    await page.getByRole('spinbutton', { name: 'Стоимость заявки' }).fill('3');
    await page.waitForTimeout(5000);
    await page.getByRole('button', { name: 'Создать' }).click();
    await page.waitForTimeout(5000);
    const categoryCell = page.locator('td.column-category_name.column-text', {
            hasText: 'Ванные комнаты',
    });
    const row = categoryCell.locator('xpath=ancestor::tr');
        
    const editCell = row.locator('td.column-edit.column-text').first();
    
    await expect(row).toBeVisible({ timeout: 30000 });
    await editCell.scrollIntoViewIfNeeded();
    await editCell.hover();
    await editCell.click();
    
    await page.waitForTimeout(5000);
    await page.getByTitle('Действия').click();
    await page.getByRole('link', { name: ' Удалить' }).click();
    await page.waitForTimeout(5000);
});