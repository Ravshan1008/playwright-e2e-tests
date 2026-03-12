import { test, expect } from '../fixtures';

test('test', async ({ page }) => {
    // timeout 5 minutes for the whole test
    test.setTimeout(300000);

    await page.goto('https://www.bildrlist.com/ru');
    await page.waitForTimeout(5000);

    await page.locator('.btn-close').click();
    await page.waitForTimeout(5000);

    // locator for the active swiper slide ("Все")
    const allTab = page.locator('div.swiper-slide-active >> a.item.current');
    await page.waitForTimeout(3000);

    // scroll into view
    await allTab.scrollIntoViewIfNeeded();
    await page.waitForTimeout(3000);

    // Электрики
    const electricians = page.locator('a[href="#category-259"].item');
    await electricians.click();
    await page.waitForTimeout(5000);

    // Сантехники
    const plumbers = page.locator('a[href="#category-481"].item');
    await plumbers.click();
    await page.waitForTimeout(5000);

    // Мебель на заказ
    const furniture = page.locator('a[href="#category-909"].item');
    await furniture.click();
    await page.waitForTimeout(5000);

    await page.waitForTimeout(3000);

});
