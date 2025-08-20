import { test, expect } from '@playwright/test';

test('Forgot password flow and login', async ({ page }) => {
  // Go to login page
  await page.goto('https://beta.adgeist.ai/login');
  console.log('Navigated to Login Page');

  // Click on Forgot Password
  const forgotPassword = page.getByText('Forgot password?', { exact: true });
  await expect(forgotPassword).toBeVisible();
  await forgotPassword.click();
  await page.waitForTimeout(3000);
  console.log('Clicked on Forgot Password Link');

  // Enter email for reset (use role instead of duplicate testid)
  await page.getByRole('textbox', { name: 'Email Address' }).fill('beast@thealteroffice.com');
  await page.getByTestId('button-tertiary-grayWithLightBorder').click();
  console.log('Submitted reset email');

  // Fill OTP (example OTP: 111111)
  for (let i = 0; i < 6; i++) {
    await page.locator(`#otp-input-${i}`).fill('1');
  }
  console.log('Entered OTP');

  // Enter new password
  await page.getByRole('textbox', { name: 'New password' }).fill('Amma@2747');
  await page.getByRole('textbox', { name: 'Confirm password' }).fill('Amma@2747');
  console.log('Entered new password and confirmed');

  // Submit password reset
  await page.getByTestId('button-tertiary-grayWithLightBorder').click();
  console.log('Submitted password reset');

  // Now back to login page
  await page.getByRole('textbox', { name: 'Email Address' }).fill('beast@thealteroffice.com');
  await page.getByRole('textbox', { name: 'Password' }).fill('Amma@2747');
  console.log('Entered credentials for login');

  // Click login
  await page.locator('#login-submit-button').click();
  console.log('Clicked login button');

  // ✅ Assertion: Ensure login successful
  await expect(page).toHaveURL(/.*dashboard/);
  console.log('✅ Successfully navigated to Dashboard');
});