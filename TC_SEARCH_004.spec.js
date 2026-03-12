import { test, expect } from '../fixtures';

test('test', async ({ page }) => {
    // timeout 5 minutes for the whole test
    test.setTimeout(300000);

    await page.goto('https://www.bildrlist.com/ru');
    await page.waitForTimeout(5000);

    await page.locator('.btn-close').click();
    await page.waitForTimeout(5000);

    const catalogButton = page.getByRole('link', { name: 'Перейти в каталог' });
    await catalogButton.scrollIntoViewIfNeeded();   
    await page.waitForTimeout(5000);
    // click
    await catalogButton.click();
    await page.waitForTimeout(5000);
    await page.locator('#btn-filter').click();
    await page.waitForTimeout(5000);
    await page.getByText('Все категории', { exact: true }).click();
    await page.waitForTimeout(5000);
    await page.locator('a.item[data-id="481"]').click();
    await page.waitForTimeout(5000);
    await page.locator('.ui-selectbox.icon.order .ui-selectbox-button').click();
    await page.locator('li.item[data-value="rating"] .item-wrapper').click();
    await page.waitForTimeout(5000);
    await page.getByRole('button', { name: 'Найти' }).click();
    await page.waitForTimeout(5000);

});
