import { test, expect } from '@playwright/test';

// ✅ Common login for every test
test.beforeEach(async ({ page }) => {
  await page.goto('http://beta.adgeist.ai/login');

  await page.getByRole('textbox', { name: 'Email Address' }).fill('kiran@thealteroffice.com');
  await page.getByRole('textbox', { name: 'Password' }).fill('Amma@2747');

  const loginButton = await page.waitForSelector('#login-submit-button', { state: 'visible' });
  const isDisabled = await loginButton.getAttribute('disabled');
  expect(isDisabled).toBeNull();
  await loginButton.click();

  await page.waitForURL('http://beta.adgeist.ai/dashboard');
});