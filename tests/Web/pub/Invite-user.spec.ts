import { test, expect } from '../../fixtures/login.fixture.js';

test('test', async ({ page }) => {
  
  await page.getByRole('link', { name: 'SETTINGS' }).click();
  await page.getByRole('button', { name: 'icon Publishing Users' }).click();
  await page.getByRole('button', { name: 'icon Publishing Users' }).click();
  await page.getByRole('button', { name: 'icon Publishing Users' }).click();
  await page.getByText('kirandarapuITWCRM').click();
  await page.getByText('Bull Jeans').click();
  await page.getByRole('link', { name: 'SETTINGS' }).click();
  await page.getByRole('button', { name: 'icon Publishing Users' }).click();
  await page.locator('#publisher-invite-user-button-2').click();
  await page.getByTestId('input-primary-default').nth(1).click();
  await page.getByTestId('input-primary-default').nth(1).fill('kirandarapu2006@gmail.com');
  await page.getByText('Select an option').nth(1).click();
  await page.locator('#invite-user-role-1').click();
  await page.getByRole('textbox', { name: 'Enter a message about the role' }).nth(1).click();
  await page.getByRole('textbox', { name: 'Enter a message about the role' }).nth(1).fill('added you as a manager role into this company workspace');
  await page.getByRole('button', { name: 'Invite' }).nth(3).click();
  await page.getByRole('button', { name: 'Invite' }).nth(3).click();
});