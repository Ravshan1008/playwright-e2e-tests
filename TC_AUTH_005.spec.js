import { test, expect } from '../fixtures';

function randomUzPhone() {
  const operators = ['90', '91', '93', '94', '95', '97', '98', '99'];
  const op = operators[Math.floor(Math.random() * operators.length)];
  const tail = String(Math.floor(Math.random() * 10_000_000)).padStart(7, '0');
  return `+998${op}${tail}`;
}

test('test', async ({ page }) => {
  test.setTimeout(300000);

  const phone = randomUzPhone();

  await page.goto('https://www.bildrlist.com/ru');

  await page.getByRole('link', { name: 'Войти' }).click();
  await page.waitForTimeout(2000);

  await page
    .getByRole('textbox', { name: 'Электронная почта или телефон' })
    .fill(phone);

  await page.waitForTimeout(2000);

  await page.getByRole('textbox', { name: 'Пароль' }).fill('123456');
  await page.waitForTimeout(2000);

  await page.getByRole('button', { name: 'Войти' }).click();
  await page.waitForTimeout(5000);
  await expect(
    page.getByText('Неправильный логин или пароль', { exact: true })
  ).toBeVisible();
  
  await page.waitForTimeout(5000);
});
