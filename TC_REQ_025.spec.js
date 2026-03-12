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

test('test', async ({ page, context }) => {
    test.setTimeout(300000);
  
    const phone = randomUzPhone();
  
    await page.goto('https://www.bildrlist.com/ru', { waitUntil: 'domcontentloaded' });
  
    const btn = page.locator('div.buttons a.btn-submit', { hasText: 'Оставить заявку' });
    await btn.scrollIntoViewIfNeeded();
    await btn.click();
  
    await page.locator('#form_data_text').fill('Test');
  
    const phoneInput = page.locator('#form_data_contact_phone');
    await setPhoneMasked(phoneInput, phone.digits9);
  
    await page.getByRole('button', { name: 'Отправить заявку' }).click();
  
    // --- logs page: get SMS code ---
    const logsPage = await context.newPage();
    const code = await getLatestUstaborCodeFromLogs(logsPage, phone.digitsForLogs);
    await page.getByRole('textbox', { name: 'Код подтверждения *' }).fill(code);
    await page.getByRole('button', { name: 'Подтвердить' }).click();
    await logsPage.waitForTimeout(3000);
    const logsPage2 = await context.newPage();
    await logsPage2.goto('https://ka8rms.bildrlist.com/request');
    await logsPage2.waitForTimeout(3000);
    await logsPage2.locator('.column-number').nth(1).click();
    await logsPage2.waitForTimeout(3000);
    await logsPage2.locator('div.btn-menu[title="Действия"]').click();
    await logsPage2.waitForTimeout(3000);
    await logsPage2.getByRole('link', { name: ' Редактировать' }).click();
    await logsPage2.waitForTimeout(3000);
    await logsPage2.getByRole('textbox', { name: 'Ваше имя? *' }).fill('Test');
    await logsPage2.waitForTimeout(3000);
    await logsPage2.getByLabel('Город', { exact: true }).selectOption('372');
    await logsPage2.waitForTimeout(3000);
    await logsPage2.getByLabel('Выберите категорию').selectOption('103');
    await logsPage2.waitForTimeout(3000);
    await logsPage2.getByRole('textbox', { name: 'Ваш город и район *' }).fill('Tashkent');
    await logsPage2.waitForTimeout(3000);
    await logsPage2.getByRole('textbox', { name: 'Ориентир (необязательно)' }).fill('Test');
    await logsPage2.waitForTimeout(3000);
    await logsPage2.getByRole('combobox').nth(2).selectOption('3672');
    await logsPage2.waitForTimeout(3000);
    await logsPage2.getByRole('spinbutton', { name: 'Вы можете предложить свою цену (необязательно)' }).fill('100000');
    await logsPage2.getByRole('textbox', { name: 'Остались пожелания? (необязательно)' }).fill('Test');
    await logsPage2.locator('#request_documents')
    .setInputFiles('tests/fixtures/test.jpeg'); 
    await logsPage2.getByRole('button', { name: 'Сохранить' }).click();
    await logsPage2.waitForTimeout(3000);
    await logsPage2.goto('https://www.bildrlist.com/ru/customer/masters');
    await logsPage2.locator('a.requests').click();
    await logsPage2.waitForTimeout(3000);
    await logsPage2.getByRole('link', { name: 'Подробнее' }).click();
    await logsPage2.waitForTimeout(3000);
    await logsPage2.getByRole('link', { name: 'Информация о заявке' }).click();
    await logsPage2.waitForTimeout(3000);
    await logsPage2.getByText('Время и цена').click();
    await logsPage2.waitForTimeout(3000);
    await logsPage2.locator('li[data-tab="tab-3"]').click();
    await logsPage2.waitForTimeout(3000);
    await logsPage2.getByRole('button', { name: 'Да' }).click();
    await logsPage2.waitForTimeout(3000);
    await logsPage2.getByRole('link', { name: 'Мои заявки' }).click();
    await logsPage2.waitForTimeout(3000);
    await logsPage2.locator('.btn-menu.menu-wrap').click();
    await logsPage2.locator('div.btn-menu.menu-wrap nav a.delete:has-text("Удалить")').click();
    await logsPage2.waitForTimeout(3000);

});