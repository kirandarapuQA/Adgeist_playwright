import { test, expect } from '@playwright/test';

test('Top-up wallet with new card', async ({ page }) => {
  await page.goto('https://beta.adgeist.ai/login');

  // Login
  await page.getByRole('textbox', { name: 'Email Address' }).fill('kiran@thealteroffice.com');
  await page.getByRole('textbox', { name: 'Password' }).fill('Amma@2747');
  await page.locator('#login-submit-button').click();

  // Wallet navigation
  await page.getByRole('link', { name: 'WALLET' }).click();
  await page.getByRole('button', { name: 'icon Top-ups' }).click();
  await page.getByRole('button', { name: 'Top-up Balance' }).click();

  // Enter amount
  await page.getByTestId('amount-input').fill('1000');
  await page.getByTestId('proceed-button').click();

  // Add new card
  await page.getByTestId('add-new-card-button').click();

  // ✅ Fill Card Number inside Stripe iframe
  const cardNumberFrame = page.frameLocator('iframe[name*="cardNumber"]');
  const cardNumberInput = cardNumberFrame.getByLabel('Credit or debit card number');
  await expect(cardNumberInput).toBeVisible({ timeout: 10000 });
  await cardNumberInput.type('6011111111111117', { delay: 100 });

  // ✅ Cardholder name (outside iframe)
  await page.getByTestId('cardholder-name-input').fill('kirandarapu');
  // ✅ Fill Expiry
  const expiryFrame = page.frameLocator('iframe[name*="cardExpiry"]');
  const expiryInput = expiryFrame.getByLabel('Credit or debit card expiration date');
  await expect(expiryInput).toBeVisible({ timeout: 10000 });
  await expiryInput.type('09 / 30', { delay: 100 });


  // ✅ Fill CVC
  const cvcFrame = page.frameLocator('iframe[name*="cardCvc"]');
  const cvcInput = cvcFrame.getByLabel('Credit or debit card CVC/CVV');
  await expect(cvcInput).toBeVisible({ timeout: 10000 });
  await cvcInput.type('123', { delay: 100 });

  // Confirm pay
  await page.getByTestId('confirm-pay-button').click();

  // Close modal
  await page.getByTestId('close-button').click();
});
