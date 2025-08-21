import { test, expect } from '../../fixtures/login.fixture.js';

test('test', async ({ page }) => {
  
   await page.getByRole('link', { name: 'WALLET' }).click();
  await page.getByRole('button', { name: 'icon Payouts' }).click();
  await page.getByRole('button', { name: 'Withdraw Balance' }).click();
  await page.getByRole('button', { name: 'Withdraw Now' }).click();
  
});