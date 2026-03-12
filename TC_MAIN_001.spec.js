import { test, expect } from '@playwright/test';

test('TC_MAIN_001 – Проверка работоспособности главной страницы', async ({ page }) => {
  test.setTimeout(300000);

  // Open main page
  const response = await page.goto('https://www.bildrlist.com/ru');
  expect(response?.status()).toBe(200);
  await page.waitForTimeout(5000);

  await page.locator('.btn-close').click();
  await page.waitForTimeout(5000);

  // Logo (hidden in DOM, so check existence)
  const logo = page.locator('img[src="/images/main/masters/chief.webp"]');
  await page.waitForTimeout(3000);
  await expect(logo).toHaveCount(1);
  await page.waitForTimeout(3000);

  // Search input
  const searchInput = page.locator('#catalog-input');
  await page.waitForTimeout(3000);
  await expect(searchInput).toBeVisible();
  await page.waitForTimeout(2000);
  await expect(searchInput).toBeEnabled();
  await page.waitForTimeout(3000);

  // Navigation menu: Services
  const servicesLink = page.locator(
    'a.btn-services[href="https://www.bildrlist.com/ru/ustabor-service"]'
  );
  await page.waitForTimeout(3000);
  await expect(servicesLink).toBeVisible();
  await page.waitForTimeout(2000);
  await expect(servicesLink).toBeEnabled();
  await page.waitForTimeout(3000);

  // Navigation menu: Blog
  const blogLink = page.locator(
    'a[data-dir="blog"][href="https://www.bildrlist.com/ru/blog"]'
  );
  await page.waitForTimeout(3000);
  await expect(blogLink).toBeVisible();
  await page.waitForTimeout(2000);
  await expect(blogLink).toBeEnabled();
  await page.waitForTimeout(3000);
});
