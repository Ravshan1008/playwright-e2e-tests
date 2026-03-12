import { test, expect } from '../fixtures';

test('test', async ({ page }) => {
  // timeout 5 minutes for the whole test
  test.setTimeout(300000);

  await page.goto('https://www.bildrlist.com/ru');
  await page.waitForTimeout(5000);

  await page.locator('.btn-close').click();
  await page.waitForTimeout(5000);

  const searchInput = page.locator('#catalog-input');

  // click into search bar
  await searchInput.click();
  await searchInput.fill('Сантех');
  await page.waitForTimeout(5000);

  await searchInput.press('Enter');
  await page.waitForTimeout(5000);
});
