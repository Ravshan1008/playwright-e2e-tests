import { test, expect } from '../fixtures';

async function getBalance(page) {
    const card = page
      .locator('div.card-title', { hasText: 'Баланс' })
      .filter({ hasText: 'Пополнить' })
      .first();
  
    await expect(card).toBeVisible({ timeout: 30000 });
  
    const text = (await card.innerText()).replace(/\u00A0/g, ' ');
    const match = text.match(/([\d\s]+(?:[.,]\d{1,2})?)\s*сўм/i);
    if (!match) throw new Error(`Balance not found in text: ${text}`);
  
    const normalized = match[1].replace(/\s/g, '').replace(',', '.');
    return Number(normalized);
  }
  

test('test', async ({ page }) => {
  test.setTimeout(300000);

  await page.goto('https://ka8rms.bildrlist.com/login?url=%2Fmaster');
  await page.waitForTimeout(5000);

  await page.getByRole('textbox', { name: 'Email или Телефон' }).fill('automation');
  await page.waitForTimeout(3000);

  await page.getByRole('textbox', { name: 'Пароль' }).fill('123456');
  await page.waitForTimeout(3000);

  await page.getByRole('button', { name: 'Войти' }).click();
  await page.waitForTimeout(7000);

  await page.locator('.column-presentation').nth(1).click();
  await page.waitForTimeout(5000);

  const balanceBefore = await getBalance(page);

  await page.getByRole('link', { name: 'Пополнить' }).click();
  await page.waitForTimeout(5000);

  const amountAdded = 10000;
  await page.getByRole('spinbutton', { name: 'Сумма *' }).fill(String(amountAdded));
  await page.waitForTimeout(3000);

  await page.getByRole('button', { name: 'Сохранить' }).click();
  await page.waitForTimeout(7000);

  await expect.poll(
    async () => {
      await page.waitForTimeout(1000);
      return await getBalance(page);
    },
    { timeout: 60000 }
  ).toBe(balanceBefore + amountAdded);

  const balanceAfter = await getBalance(page);
  expect(balanceAfter).toBe(balanceBefore + amountAdded);
});