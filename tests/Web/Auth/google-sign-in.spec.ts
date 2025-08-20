import { expect, test } from '@playwright/test';

test('test', async ({ page }) => {
  await page.goto('http://localhost:3000/login');
  await page.getByRole('button', { name: 'google ENTER WITH GOOGLE' }).click();
  await page.getByRole('textbox', { name: 'Email or phone' }).click();
  await page
    .getByRole('textbox', { name: 'Email or phone' })
    .fill('beast@thealteroffice.com');
  await page.getByRole('button', { name: 'NEXT' }).click();
  await page
    .getByRole('textbox', { name: 'Enter your password' })
    .fill("Don'tShare1");
  await page.getByRole('button', { name: 'Next' }).click();
});
