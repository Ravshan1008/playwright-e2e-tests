import { test, expect } from '../fixtures';
  
  
  function randomUzPhone() {
    const operators = ['98', '77'];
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

    const phone = randomUzPhone();

    await page.goto('https://www.bildrlist.com/ru');
    await page.waitForTimeout(5000);
    const btn = page.locator('div.buttons a.btn-submit', { hasText: 'Оставить заявку' });
    
    await btn.scrollIntoViewIfNeeded();
    await btn.click();
  

    await page.waitForTimeout(5000);

    const phoneInput = page.locator('#form_data_contact_phone');
    await setPhoneMasked(phoneInput, phone.digits9);

    await page.getByRole('button', { name: 'Заполнить детали' }).click();
    await page.getByRole('textbox', { name: 'Ваш город и район' }).fill('Ташкент');
    await page.waitForTimeout(5000);
    await page.getByRole('button', { name: 'Отправить заявку' }).click();
    await page.waitForTimeout(3000);
    await expect(
        page.locator('button.btn-submit', { hasText: 'Подтвердить' })
      ).toBeHidden();
    
    
});