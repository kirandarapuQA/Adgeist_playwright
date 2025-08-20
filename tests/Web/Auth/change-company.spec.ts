import { expect, test } from '@playwright/test';

test('test', async ({ page }) => {
  await page.goto('http://localhost:3000/login');
  await page.getByRole('button', { name: 'Sign Up' }).click();
  await page.getByTestId('login-tab').click();
  await page.getByRole('textbox', { name: 'Email Address' }).click();
  await page.getByRole('textbox', { name: 'Email Address' }).click();
  await page
    .getByRole('textbox', { name: 'Email Address' })
    .fill('rohandarapu@email.com');
  await page.locator('.rounded-3xl.border').click();
  await page.getByRole('textbox', { name: 'Password' }).click();
  await page.getByRole('textbox', { name: 'Password' }).fill('Amma@');
  await page.getByRole('textbox', { name: 'Email Address' }).click();
  await page.getByRole('textbox', { name: 'Email Address' }).press('ArrowLeft');
  await page
    .getByRole('textbox', { name: 'Email Address' })
    .fill('rohandarapu@emaig.com');
  await page.getByRole('textbox', { name: 'Password' }).click();
  await page
    .getByTestId('input-secondary-default-icon-container')
    .getByRole('button')
    .click();
  await page.getByText('Forgot password?Login').dblclick();
  await page
    .getByRole('textbox', { name: 'Email Address' })
    .fill('rohandarapu@maig.com');
  await page.getByRole('textbox', { name: 'Email Address' }).click();
  await page.getByRole('textbox', { name: 'Email Address' }).press('ArrowLeft');
  await page.getByRole('textbox', { name: 'Email Address' }).press('ArrowLeft');
  await page.getByRole('textbox', { name: 'Email Address' }).press('ArrowLeft');
  await page.getByRole('textbox', { name: 'Email Address' }).press('ArrowLeft');
  await page.getByRole('textbox', { name: 'Email Address' }).press('ArrowLeft');
  await page
    .getByRole('textbox', { name: 'Email Address' })
    .fill('rohandarapu@gmaig.com');
  await page
    .getByRole('textbox', { name: 'Email Address' })
    .press('ArrowRight');
  await page
    .getByRole('textbox', { name: 'Email Address' })
    .press('ArrowRight');
  await page
    .getByRole('textbox', { name: 'Email Address' })
    .press('ArrowRight');
  await page
    .getByRole('textbox', { name: 'Email Address' })
    .press('ArrowRight');
  await page
    .getByRole('textbox', { name: 'Email Address' })
    .fill('rohandarapu@gmail.com');
  await page.getByRole('textbox', { name: 'Password' }).click();
  await page.getByRole('textbox', { name: 'Password' }).fill('Amma@2747');
  await page.locator('#login-submit-button').click();
  await page.getByRole('link', { name: 'WALLET' }).click();
  await page.getByRole('button', { name: 'icon Top-ups' }).click();
  await page.getByRole('button', { name: 'Top-up Balance' }).click();
  await page.getByRole('button', { name: 'close-btn' }).click();
  await page.getByText('Blockers').click();
  await page.getByRole('button', { name: 'Close blockers' }).click();
  await page.getByText('Bull Jeans').first().click();
  await page.getByText('CRM').click();
});
