import { test, expect } from '../fixtures';

function randomString(prefix = 'user') {
  return `${prefix}_${Date.now()}_${Math.floor(Math.random() * 1000)}`;
}
function randomPhoneUZ() {
  return `998 9${Math.floor(10000000 + Math.random() * 89999999)}`;
}

test('test', async ({ page }) => {
  test.setTimeout(300000);

  const systemName = randomString('User');
  const login = randomString('login');
  const phone = randomPhoneUZ();

  await page.goto('https://ka8rms.bildrlist.com/login?url=%2Fmaster', { waitUntil: 'domcontentloaded' });

  await page.getByRole('textbox', { name: 'Email или Телефон' }).fill('automation');
  await page.waitForTimeout(3000);
  await page.getByRole('textbox', { name: 'Пароль' }).fill('123456');
  await page.waitForTimeout(3000);
  await page.getByRole('button', { name: 'Войти' }).click(),
  await page.waitForTimeout(3000);
  await page.getByRole('link', { name: 'Добавить' }).click();
  await page.waitForTimeout(3000);
  await page.getByRole('textbox', { name: 'Имя в системе *' }).fill(systemName);
  await page.waitForTimeout(3000);
  await page.getByRole('textbox', { name: 'Телефон *' }).fill(phone);
  await page.waitForTimeout(3000);
  await page.getByLabel('Город').selectOption('372');
  await page.getByLabel('Опыт работы').selectOption('1');
  await page.waitForTimeout(3000);

  await page.getByText('Настройки*').click();
  await page.getByLabel('Раздел').selectOption('1');
  await page.getByRole('textbox', { name: 'Логин *' }).fill(login);
  await page.getByRole('textbox', { name: 'Пароль *' }).fill('123456user');

  await page.waitForTimeout(3000);
  await page.getByRole('button', { name: 'Создать' }).click();

  await page.getByText('О мастере*').click();
  await page.locator('#form_data_about').fill('testing');
  await page.waitForTimeout(3000);
  await page.getByRole('button', { name: 'Создать' }).click();
  await page.waitForTimeout(3000);
  await page.goto('https://ka8rms.bildrlist.com/master', {
    waitUntil: 'domcontentloaded',
  });

  const userLink = page.getByRole('link', { name: systemName });

  await expect(userLink).toBeVisible({ timeout: 20000 });
  await page.waitForTimeout(3000);
  await userLink.click();
  await page.waitForTimeout(3000);
  await page.locator('div.btn-menu[title="Действия"]').click();
  await page.waitForTimeout(3000);
  await page.locator('a.master-delete').click();
  await page.waitForTimeout(3000);
});
