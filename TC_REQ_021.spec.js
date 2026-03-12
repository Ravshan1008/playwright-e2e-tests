import { test, expect } from '../fixtures';

function randomUzPhone() {
  const operators = ['98', '77'];
  const op = operators[Math.floor(Math.random() * operators.length)];
  const seven = String(Math.floor(Math.random() * 10_000_000)).padStart(7, '0');

  return {
    digits9: `${op}${seven}`,
    digitsForLogs: `998${op}${seven}`,
  };
}

async function setPhoneMasked(input, digits9) {
  const targetValue = `+998 ${digits9}`;

  for (let attempt = 1; attempt <= 5; attempt++) {
    await input.click();
    await input.evaluate((el, v) => {
      el.focus();
      el.value = v;
      el.dispatchEvent(new Event('input', { bubbles: true }));
      el.dispatchEvent(new Event('change', { bubbles: true }));
      el.blur();
    }, targetValue);

    await input.page().waitForTimeout(150);

    const val = await input.inputValue();
    const onlyDigits = val.replace(/\D/g, '');
    const tail9 = onlyDigits.slice(-9);

    if (tail9 === digits9) return;

    if (attempt === 5) {
      throw new Error(
        `Phone mask failed after ${attempt} attempts. value="${val}" digitsOnly="${onlyDigits}" expectedTail="${digits9}"`
      );
    }
  }
}

async function getLatestUstaborCodeFromLogs(logsPage, phoneDigits) {
  await logsPage.goto('https://ka8rms.bildrlist.com/logs/sms');
  await logsPage.waitForTimeout(3000);

  await logsPage.locator('#form_data_login').fill('automation');
  await logsPage.locator('#form_data_password').fill('123456');
  await logsPage.getByRole('button', { name: 'Войти' }).click();
  await logsPage.waitForTimeout(3000);

  const row = logsPage.locator('tr', { hasText: phoneDigits }).first();
  await expect(row).toBeVisible({ timeout: 30000 });

  const tds = row.locator('td');
  const tdCount = await tds.count();

  let msg = '';
  for (let i = 0; i < tdCount; i++) {
    const text = (await tds.nth(i).innerText()).trim();
    if (text.includes('Ustabor.uz') || text.includes('Код подтверждения')) {
      msg = text;
      break;
    }
  }

  const match = msg.match(/Ustabor\.uz:\s*(\d{4,6})/);
  if (!match) throw new Error(`Could not extract code from message: ${msg}`);

  return match[1];
}

async function getProgressPercent(page) {
    const txt = (await page.locator('.value').textContent()) ?? '';
    const m = txt.match(/\d+/);
    if (!m) throw new Error(`Could not parse percent from .value text: "${txt}"`);
    return Number(m[0]);
  }
  
  async function expectProgressDecreasedAfterBack(page) {
    const before = await getProgressPercent(page);
  
    await page.locator('div.back').click();
  
    await expect
      .poll(async () => await getProgressPercent(page), { timeout: 10000 })
      .not.toBe(before);
  
    const after = await getProgressPercent(page);
    expect(after).toBeLessThan(before);
  
    return after; // return new value for chaining
  }
  
  async function expectProgressIncreasedAfterRepeat(page) {
    const before = await getProgressPercent(page);
  
    // repeat the same action that previously increased the progress
    await page.getByText('Завтра').click();
  
    await expect
      .poll(async () => await getProgressPercent(page), { timeout: 10000 })
      .not.toBe(before);
  
    const after = await getProgressPercent(page);
    expect(after).toBeGreaterThan(before);
  }

  

test('test', async ({ page, context }) => {
    test.setTimeout(300000);

    const phone = randomUzPhone();

    await page.goto('https://www.bildrlist.com/ru');
    await page.waitForTimeout(5000);

    const btn = page.locator('div.buttons a.btn-submit', { hasText: 'Оставить заявку' });
    await btn.scrollIntoViewIfNeeded();
    await btn.click();

    await page.waitForTimeout(5000);
    await page.locator('#form_data_text').fill('Test');

    const phoneInput = page.locator('#form_data_contact_phone');
    await setPhoneMasked(phoneInput, phone.digits9);

    await page.getByRole('button', { name: 'Отправить заявку' }).click();
    await page.waitForTimeout(3000);

    const logsPage = await context.newPage();
    const code = await getLatestUstaborCodeFromLogs(logsPage, phone.digitsForLogs);
    await logsPage.close();

    await page.waitForTimeout(3000);
    await page.getByRole('textbox', { name: 'Код подтверждения *' }).fill(code);
    await page.waitForTimeout(3000);
    await page.getByRole('button', { name: 'Подтвердить' }).click();
    await page.waitForTimeout(3000);

    await page.getByRole('link', { name: 'Заполнить детали' }).click();
    await page.waitForTimeout(3000);
    await page.getByRole('button', { name: 'Да' }).click();
    await page.waitForTimeout(3000);
    await page.locator('.list > div').first().click();
    await page.getByRole('button', { name: 'Пропустить' }).click();
    await page.waitForTimeout(3000);

    await page.getByText('Завтра').click();
    await page.waitForTimeout(3000);

    // go back and verify progress decreased
    await expectProgressDecreasedAfterBack(page);

    // repeat the action and verify progress increased again
    await expectProgressIncreasedAfterRepeat(page);

    await page.waitForTimeout(3000);
    await page.getByText('Днем').click();
    await page.waitForTimeout(3000);
    await page.getByRole('textbox', { name: 'Укажите город и район, чтобы с вами связались мастера поблизости' }).fill('Tashkent');
    await page.getByRole('button', { name: 'ВЫЗВАТЬ МАСТЕРА' }).click();
    await page.waitForTimeout(3000);
    await page.locator('#btn-header-profile').click();
    await page.waitForTimeout(3000);
    await page.getByRole('link', { name: 'Мои заявки' }).click();
    await page.waitForTimeout(3000);
    await page.locator('.btn-menu.menu-wrap').click();
    await page.locator('div.btn-menu.menu-wrap nav a.delete:has-text("Удалить")').click();
    await page.waitForTimeout(3000);
});
