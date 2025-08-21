import { test, expect } from '../../fixtures/login.fixture.js';
import path from 'path';

test('Create Adspace flow', async ({ page }) => {
  await page.goto('http://beta.adgeist.ai/login');


/*  // Wait for dashboard
  await page.waitForURL('https://beta.adgeist.ai/publisher/dashboard');*/

  // Navigate to Adspaces
  await page.getByRole('link', { name: /adspaces/i }).click();
  await page.getByTestId('button-primary').click();

  // Random string (simple)
  const randomString = Math.random().toString(36).substring(2, 10); // "x8dj3z1q"


  // Fill Adspace Name
  // Combine for unique names
  const adspaceName = `Sample Adspace ${randomString}`;
  await page.getByRole('textbox', { name: 'Adspace Name*' }).fill(adspaceName);

  // Fill Description
  await page.getByRole('textbox', { name: 'Adspace Description*' }).fill(
    'In this adspace to promote the new brands'
  );

  // Upload Screenshot
  const filePath = path.join(__dirname, 'image-20250729-155806.png');
  await page.setInputFiles('input[type="file"]', filePath);

  // Choose pricing model
  await page.getByRole('main').getByText('Choose Pricing Model').click();
//  await page.locator('#adspace-details-pricing-model-0').click();
  await page.getByRole('spinbutton', { name: 'Minimum Price (In ₹)*' }).fill('111');

  // Go to next step
  await page.getByTestId('next-button-from-adspace-details-button').click();

  // Enable responsive ad size & select Square
  await page.locator('#adspace-details-responsive-ad-size-switch').click();
  await page.getByRole('checkbox', { name: 'Square' }).check();

  // Save and go back to Adspaces list
  await page.getByTestId('next-button-from-specifications-button').click();
  await page.getByTestId('button-tertiary-grayWithLightBorder').click();
  await page.getByRole('link', { name: /adspaces/i }).click();

  // Search newly created Adspace
  await page.getByRole('textbox', { name: 'Search' }).fill('sample adspace 1122');
});