import { test, expect } from '../fixtures';

test('test', async ({ page }) => {
    test.setTimeout(300000);
    await page.goto('https://www.bildrlist.com/ru');
    await page.waitForTimeout(5000);
    await page.getByRole('textbox', { name: 'Напишите, что нужно сделать' }).fill('сантехники');
    await page.locator('#ui-id-2').click();
    await page.waitForTimeout(5000);
    await expect(
        page.locator('a.catalog[href*="/catalog/plumbing"]')
      ).toBeVisible();
      
});