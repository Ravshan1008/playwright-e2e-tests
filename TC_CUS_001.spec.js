import { test, expect } from '../fixtures';

// random name / login (letters + numbers)
function randomString(prefix = 'user', length = 6) {
  const chars = 'abcdefghijklmnopqrstuvwxyz0123456789';
  let result = prefix + '_';
  for (let i = 0; i < length; i++) {
    result += chars[Math.floor(Math.random() * chars.length)];
  }
  return result;
}

function randomPassword(length = 6) {
  const chars = 'abcdefghijklmnopqrstuvwxyz0123456789';
  let password = '';
  for (let i = 0; i < length; i++) {
    password += chars[Math.floor(Math.random() * chars.length)];
  }
  return password;
}

function randomEmail() {
    const timestamp = Date.now();
    return `user_${timestamp}@testmail.com`;
  }
  

test('добавление заказчика с почтой', async ({ page }) => {
  test.setTimeout(300000);

  // generate random data
  const systemName = randomString('User');
  const login = randomEmail();
  const password = randomPassword();

  await page.goto('https://ka8rms.bildrlist.com/login?url=%2Fcustomer');

  await page.getByRole('textbox', { name: 'Email или Телефон' }).fill('automation');
  await page.waitForTimeout(5000);
  await page.getByRole('textbox', { name: 'Пароль' }).fill('123456');
  await page.waitForTimeout(5000);
  await page.getByRole('button', { name: 'Войти' }).click();
  await page.waitForTimeout(5000);
  await page.getByRole('link', { name: 'Добавить' }).click();
  await page.waitForTimeout(5000);
  await page.getByRole('textbox', { name: 'Имя в системе *' }).fill(systemName);
  await page.waitForTimeout(5000);
  await page.getByRole('textbox', { name: 'Логин *' }).fill(login);
  await page.waitForTimeout(5000);
  await page.getByRole('textbox', { name: 'Пароль *' }).fill(password);
  await page.waitForTimeout(5000);
  await page.getByRole('button', { name: 'Сохранить' }).click();
  await page.waitForTimeout(5000);
});
