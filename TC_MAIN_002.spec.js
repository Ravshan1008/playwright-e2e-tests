import { test, expect } from '@playwright/test';

test('test', async ({ page }) => {

    test.setTimeout(300000);

    await page.goto('https://www.bildrlist.com/ru');
    await page.waitForTimeout(5000);

    await page.locator('.btn-close').click();
    await page.waitForTimeout(5000);

    await page.locator('nav.nav-menu.sites .label').hover();
    await page.waitForTimeout(5000);

    const autoLink = page.locator('a[data-key="auto"]');
    await expect(autoLink).toBeVisible({ timeout: 5000 });

    await Promise.all([
    page.waitForURL(/auto\.bildrlist\.com/),
    autoLink.click()
    ]);
    await page.waitForTimeout(5000);
});