import { test, expect } from '@playwright/test';

test('test', async ({ page, context }) => {
  test.setTimeout(300000);

  await page.goto('https://www.bildrlist.com/ru');
  await page.waitForTimeout(5000);

  // close popup
  await page.locator('.btn-close').click();
  await page.waitForTimeout(5000);

  // rules link
  const btnRules = page.getByRole('link', { name: 'Правила и условия', exact: true });

  await btnRules.scrollIntoViewIfNeeded();
  await page.waitForTimeout(5000);

  await btnRules.click();
  await page.waitForTimeout(5000);

  await expect(page).toHaveURL('https://www.bildrlist.com/ru/rules');
  await page.waitForTimeout(5000);


  await page.goto('https://www.bildrlist.com/ru');
  await page.waitForTimeout(5000);
  const btnContacts = page.getByRole('link', { name: 'Написать нам', exact: true });

  await btnContacts.scrollIntoViewIfNeeded();
  await page.waitForTimeout(5000);

  await btnContacts.click();
  await page.waitForTimeout(5000);

  await expect(page).toHaveURL('https://www.bildrlist.com/ru/contacts');
  await page.waitForTimeout(5000);


  await page.goto('https://www.bildrlist.com/ru');
  await page.waitForTimeout(5000);
    // facebook link
  const fbLink = page.locator('a[href="https://www.facebook.com/ustabor.uz/"]');

  await fbLink.scrollIntoViewIfNeeded();
  await page.waitForTimeout(5000);

  // click + wait for new tab
  const [fbPage] = await Promise.all([
    context.waitForEvent('page'),
    fbLink.click(),
  ]);

  await fbPage.waitForTimeout(5000);
  await fbPage.waitForLoadState('domcontentloaded');
  await page.waitForTimeout(5000);

  // validate facebook url
  await expect(fbPage).toHaveURL('https://www.facebook.com/ustabor.uz/');
});
