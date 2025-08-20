import { test, expect } from '@playwright/test';

test('test', async ({ page }) => {
  await page.goto('https://beta.adgeist.ai/login');
  
  await page.getByRole('textbox', { name: 'Email Address' }).fill('kirandarapu2006@gmail.com');
 
  await page.getByRole('textbox', { name: 'Password' }).fill('Kiran@2747');
  await page.locator('#login-submit-button').click();
  await page.getByRole('link', { name: 'PROMOTIONS' }).click();
  await page.getByText('Campaigns 2747').click();
  await page.getByRole('button', { name: 'New Campaign' }).click();
  //await page.getByRole('textbox', { name: 'Campaign Name*' }).click();
 
  await page.getByRole('textbox', { name: 'Campaign Name* Name must be' }).fill('Nike new21');
 
  await page.getByRole('textbox', { name: 'Campaign Description' }).fill('in this campaign to promote the nike brand');
  await page.getByTestId('next-button-from-campaign-details-button').click();
  await page.locator('#company-card-2').getByRole('img', { name: 'publisher_image' }).click();
  await page.locator('#adspace-card-1').getByRole('img', { name: 'adSpace_image' }).first().click();
 // await page.getByRole('button', { name: 'upload-icon Upload Image or' }).click();
  const uploadButton = page.locator('button:has-text("Upload Image or")');
  await uploadButton.waitFor({ state: 'visible' });
  await uploadButton.click();
  await page.pause();
  await page.setInputFiles('input[type="file"]', 'Nike 22.png');

  //await page.getByRole('button', { name: 'upload-icon Upload Image or' }).setInputFiles('Nike 22.png');
  await page.getByRole('button', { name: 'Save changes' }).click();
  
  await page.getByRole('textbox', { name: 'Title* Title is required' }).fill('Nike');
 
  await page.getByRole('textbox', { name: 'Description*' }).fill('nike is the brand');
  
  await page.getByRole('textbox', { name: 'CTA URL*' }).fill('https://www.nike.com');
  await page.getByTestId('next-button-from-upload-content-button').click();
  await page.getByRole('checkbox', { name: 'Male', exact: true }).click();
  await page.getByRole('checkbox', { name: 'Female' }).click();
  await page.locator('#target-state-dropdown').nth(1).click();
  await page.getByRole('textbox', { name: 'Search', exact: true }).click();
  await page.getByRole('textbox', { name: 'Search', exact: true }).fill('karna');
  await page.locator('#target-state-dropdown-0').click();
  await page.getByTestId('next-button-from-targeting-options-button').click();
  await page.getByRole('spinbutton', { name: 'Total Budget ₹*' }).click();
  await page.getByRole('spinbutton', { name: 'Total Budget ₹*' }).fill('10000');
  await page.locator('#budget-limit-dropdown').nth(1).click();
  await page.locator('#budget-limit-dropdown-0').click();
  await page.locator('div').filter({ hasText: /^₹100$/ }).click();
  await page.locator('div').filter({ hasText: /^₹100$/ }).click();
  await page.locator('#target-end-date-calendar').click();
  await page.getByRole('button', { name: 'eptember 6,' }).click();
  await page.getByTestId('next-button-from-budget-and-settings-button').click();
  await page.getByRole('button', { name: 'Go to Promotion' }).click();
  await page.getByText('Campaigns 2747').click();
  await page.getByRole('textbox', { name: 'Search' }).click();
  await page.getByRole('textbox', { name: 'Search' }).fill('nike');
});