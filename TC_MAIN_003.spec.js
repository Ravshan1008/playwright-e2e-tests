import { test, expect } from '@playwright/test';

test('test', async ({ page }) => {

test.setTimeout(300000);

await page.goto('https://www.bildrlist.com/ru');
await page.waitForTimeout(5000);

await page.locator('.btn-close').click();
await page.waitForTimeout(5000);

await page.locator('a.btn-services').click();
await page.waitForTimeout(5000);
await page.locator('#btn-region').click();
await page.waitForTimeout(5000);
await page.locator('li[data-country_id="529"][data-id="580"]').click();
await page.waitForTimeout(5000);
await page.locator('#btn-region').click();
await page.locator('li[data-country_id="529"][data-id="580"]').click();

await expect(page).toHaveURL(/\/uz\/ustabor-service/);
});