import { test, expect } from '../fixtures';

function randomName() {
  const base = ['Test', 'Auto', 'User', 'Client', 'Zohid'];
  const pick = base[Math.floor(Math.random() * base.length)];
  return `${pick}_${Date.now().toString().slice(-6)}`;
}


function randomUzPhone() {
  const operators = ['90', '91', '93', '94', '95', '97', '98', '99'];
  const op = operators[Math.floor(Math.random() * operators.length)];
  const seven = String(Math.floor(1000000 + Math.random() * 9000000));
  return {
    ui: `+998 ${op}${seven}`,
    digits: `998${op}${seven}`, 
  };
}

test('registration заказчик with sms code', async ({ page, context }) => {
  test.setTimeout(300000);

  const name = randomName();
  const phone = randomUzPhone();

  await page.goto('https://www.bildrlist.com/ru');

  await page.getByRole('link', { name: 'Войти' }).click();
  await page.getByRole('link', { name: 'РЕГИСТРАЦИЯ' }).click();
  await page.getByText('Я Заказчик').click();

  await page.getByRole('textbox', { name: 'Имя' }).fill(name);
  await page.waitForTimeout(5000);
  await page.getByRole('textbox', { name: '+' }).fill(phone.ui);
  await page.waitForTimeout(5000);
  await page.getByRole('button', { name: 'Зарегистрироваться' }).click();
  await page.waitForTimeout(2000);
  await expect(page).toHaveURL('https://www.bildrlist.com/ru');

});
