import { test, expect } from '../fixtures';
  

test('registration заказчик with sms code', async ({ page, context }) => {
    test.setTimeout(300000);

    await page.goto('https://www.bildrlist.com/ru');
    await page.waitForTimeout(5000);
    const btn = page.locator('div.buttons a.btn-submit', { hasText: 'Оставить заявку' });
    
    await btn.scrollIntoViewIfNeeded();
    await btn.click();
    await page.waitForTimeout(5000);
    await page.locator('#form_data_text').fill('Test');

    await page.waitForTimeout(5000);

    await page.getByRole('button', { name: 'Заполнить детали' }).click();
    await page.getByRole('textbox', { name: 'Ваш город и район' }).fill('Ташкент');
    await page.waitForTimeout(5000);
    await page.getByRole('button', { name: 'Отправить заявку' }).click();
    await page.waitForTimeout(3000);
    await expect(
        page.locator('button.btn-submit', { hasText: 'Подтвердить' })
      ).toBeHidden();
    
    
});