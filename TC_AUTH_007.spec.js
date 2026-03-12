import { test, expect } from '../fixtures';

function randomGmail() {
  const letters = 'abcdefghijklmnopqrstuvwxyz';
  let name = '';
  for (let i = 0; i < 8; i++) {
    name += letters[Math.floor(Math.random() * letters.length)];
  }
  return `${name}${Date.now().toString().slice(-4)}@gmail.com`;
}

test('test', async ({ page }) => {
  test.setTimeout(300000);

  const email = randomGmail();

  await page.goto('https://www.bildrlist.com/ru');

  await page.getByRole('link', { name: 'Войти' }).click();
  await page.waitForTimeout(5000);

  await page
    .getByRole('textbox', { name: 'Электронная почта или телефон' })
    .fill(email);

  await page.waitForTimeout(5000);

  await page.getByRole('textbox', { name: 'Пароль' }).fill('123456');
  await page.waitForTimeout(5000);

  await page.getByRole('button', { name: 'Войти' }).click();

  await expect(
    page.getByText('Неправильный логин или пароль', { exact: true })
  ).toBeVisible();

});
