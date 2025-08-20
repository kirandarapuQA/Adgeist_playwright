import { expect, test } from '@playwright/test';

test('test', async ({ page }) => {
  await page.goto('http://localhost:3000/login');
  await page.getByRole('textbox', { name: 'Email Address' }).click();
  await page
    .getByRole('textbox', { name: 'Email Address' })
    .fill('rohandarapu@gmail.com');
  await page.getByRole('textbox', { name: 'Password' }).click();
  await page.getByRole('textbox', { name: 'Password' }).fill('Amma@2747');
  await page
    .getByTestId('input-secondary-default-icon-container')
    .getByRole('button')
    .click();
  await page
    .getByTestId('input-secondary-default-icon-container')
    .getByRole('button')
    .click();
  await page.locator('#login-submit-button').click();
});
