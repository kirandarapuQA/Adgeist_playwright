// Update the import path below if the file is located elsewhere
import { test, expect } from '../../fixtures/login.fixture.js';


test('test', async ({ page }) => {
  

  await page.getByRole('link', { name: 'ADSPACES' }).click();
  await page.getByRole('link', { name: 'ADSPACES' }).click();
  const button = page.locator('#publisher-adspace-new-button-1');
  await button.scrollIntoViewIfNeeded();
  await button.click();
  await page.getByTestId('misc-button-button').nth(2).click();
  await page.getByRole('textbox', { name: 'Adspace Name*' }).click();
  await page.getByRole('textbox', { name: 'Adspace Name*' }).press('CapsLock');
  await page.getByRole('textbox', { name: 'Adspace Name*' }).fill('D');
  await page.getByRole('textbox', { name: 'Adspace Name*' }).press('CapsLock');
  await page.getByRole('textbox', { name: 'Adspace Name* Name must be' }).fill('Dashboard ');
  await page.getByRole('textbox', { name: 'Adspace Name* Name must be' }).press('CapsLock');
  await page.getByRole('textbox', { name: 'Adspace Name* Name must be' }).fill('Dashboard Page');
  await page.getByRole('textbox', { name: 'Adspace Name*' }).click();
  await page.getByRole('textbox', { name: 'Adspace Name*' }).fill('Dashboard Page');
  await page.getByRole('textbox', { name: 'Adspace Description*' }).click();
  await page.getByRole('textbox', { name: 'Adspace Description*' }).fill('dashboard page for promoting the new brands to generate the revenue');
  await page.getByRole('img', { name: 'upload-icon' }).click();
  await page.locator('body').setInputFiles('Adspace placement 2.jpg');
  await page.locator('#adspace-details-pricing-model').nth(1).click();
  await page.locator('#adspace-details-pricing-model-0').click();
  await page.getByRole('spinbutton', { name: 'Minimum Price (In ₹)*' }).click();
  await page.getByRole('spinbutton', { name: 'Minimum Price (In ₹)*' }).fill('1000');
  await page.getByRole('main').locator('div').filter({ hasText: 'Adspace detailsEnter the' }).nth(2).click();
  await page.getByRole('main').locator('div').filter({ hasText: 'Adspace detailsEnter the' }).nth(2).click();
  await page.getByRole('main').locator('div').filter({ hasText: 'Adspace detailsEnter the' }).nth(2).click();
  await page.getByTestId('next-button-from-adspace-details-button').click();
  await page.locator('#adspace-details-responsive-ad-size-switch').click();
  await page.getByRole('checkbox', { name: 'Vertical' }).click();
  await page.getByTestId('next-button-from-specifications-button').click();
  await page.getByTestId('button-tertiary-grayWithLightBorder').click();
  await page.getByRole('link', { name: 'ADSPACES' }).click();
  await page.getByText('Dashboard Page').click();
  await page.getByRole('button', { name: 'close-btn' }).click();
  await page.getByRole('button', { name: 'Yes' }).click();
});