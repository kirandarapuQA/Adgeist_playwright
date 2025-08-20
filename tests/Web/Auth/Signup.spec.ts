import { test, expect } from '@playwright/test';

test('test', async ({ page }) => {
  await page.goto('https://beta.adgeist.ai/login');
  await page.getByRole('button', { name: 'Sign Up' }).click();
  
  await page.getByRole('textbox', { name: 'Full Name' }).fill('Marsh');

  await page.getByRole('textbox', { name: 'Email Address' }).fill('darapukiran7@gmail.com');
 
  await page.getByRole('textbox', { name: 'Password' }).fill('Amma@2747');
  await page.getByTestId('checkbox').click();
  await page.getByRole('button', { name: 'Get Started' }).click();
  
  await page.locator('#otp-input-0').click();
  await page.getByTestId('button-tertiary-grayWithLightBorder').click();
});