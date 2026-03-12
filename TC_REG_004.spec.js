import { test, expect } from '../fixtures';

function randomName(length = 6) {
  const letters = 'abcdefghijklmnopqrstuvwxyz';
  let name = '';
  for (let i = 0; i < length; i++) name += letters[Math.floor(Math.random() * letters.length)];
  return name.charAt(0).toUpperCase() + name.slice(1);
}


function randomUzPhone() {
  const operators = ['90', '91', '93', '94', '95', '97', '98', '99'];
  const op = operators[Math.floor(Math.random() * operators.length)];
  const seven = String(Math.floor(Math.random() * 10_000_000)).padStart(7, '0');

  return {
    digits9: `${op}${seven}`,         
    digitsForLogs: `998${op}${seven}`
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
  
  

test('registration заказчик with sms code', async ({ page, context }) => {
  test.setTimeout(300000);

  const name = randomName();
  const phone = randomUzPhone();

  await page.goto('https://www.bildrlist.com/ru');

  await page.getByRole('link', { name: 'Войти' }).click();
  await page.waitForTimeout(5000);

  await page.getByRole('link', { name: 'РЕГИСТРАЦИЯ' }).click();
  await page.getByText('Я Заказчик').click();
  await page.waitForTimeout(5000);

  await page.getByRole('textbox', { name: 'Имя' }).fill(name);

  // phone input (mask-proof)
  const phoneInput = page.getByRole('textbox', { name: '+' });
  await setPhoneMasked(phoneInput, phone.digits9);

  await page.locator('#form_registration_user_rules').click();
  await page.waitForTimeout(5000);

  await page.getByRole('button', { name: 'Зарегистрироваться' }).click();
  await page.waitForTimeout(3000);
  
});
