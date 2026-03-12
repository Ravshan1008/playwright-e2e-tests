import { test, expect } from '../fixtures';

function randomName(length = 6) {
    const letters = 'abcdefghijklmnopqrstuvwxyz';
    let name = '';
    for (let i = 0; i < length; i++) name += letters[Math.floor(Math.random() * letters.length)];
    return name.charAt(0).toUpperCase() + name.slice(1);
  }
test('registration заказчик with sms code', async ({ page }) => {
  test.setTimeout(300000);

  const name = randomName();
  const phone = {
    ui: '986762435',
    digits: '986762435',
  };

  await page.goto('https://www.bildrlist.com/ru');

  await page.getByRole('link', { name: 'Войти' }).click();
  await page.getByRole('link', { name: 'РЕГИСТРАЦИЯ' }).click();
  await page.getByText('Я Заказчик').click();

  await page.getByRole('textbox', { name: 'Имя' }).fill(name);
  await page.waitForTimeout(5000);

  await page.getByRole('textbox', { name: '+' }).fill(phone.ui);
  await page.waitForTimeout(5000);

  await page.getByRole('button', { name: 'Зарегистрироваться' }).click();
  await page.waitForTimeout(5000);

  await expect(
    page.getByText('Этот номер телефона уже закреплен за аккаунтом')
  ).toBeVisible();

  console.log({ name, phone: phone.ui });
});
