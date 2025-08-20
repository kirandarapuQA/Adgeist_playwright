import { test, expect } from '../fixtures/onboarding-login.fixture.js';

test('test', async ({ page }) => {
  
  await page.getByRole('button', { name: 'file-upload upload-icon Drop' }).click();
  await page.getByRole('button', { name: 'file-upload upload-icon Drop' }).setInputFiles('C:\Users\test\Documents\Adgiest\alexa.png');
  await page.getByTestId('button-primary').click();
  
  await page.getByRole('textbox', { name: 'Brand name' }).fill('alexa');
  await page.locator('#nature-of-business-dropdown').nth(1).click();
  await page.locator('#nature-of-business-dropdown-4').click();
  await page.getByRole('textbox', { name: 'Contact number' }).fill('8689456849');
  
  await page.getByRole('textbox', { name: 'Official mail ID' }).fill('alexa@gmail.com');
  await page.getByTestId('next-button-from-complete-business-profile-button').click();
  
   // Generate random GST
  const randomGST = generateRandomGST();
  console.log('Generated GST:', randomGST);

  // Fill GST field
 

  await page.getByRole('textbox', { name: 'GST number' }).fill(randomGST);



  await page.locator('.relative.top-8 > .relative').click();
  await page.getByTestId('previous-button-from-choose-your-path-button').click();
  await page.locator('#advertiser-publisher-switch').click();
  await page.getByTestId('next-button-from-choose-your-path-button').click();
  await page.locator('#select-adspace-checkbox-0').click();
  await page.locator('#select-adspace-checkbox-1').click();
  await page.locator('#select-adspace-checkbox-2').click();
  await page.getByTestId('next-button-from-select-types-of-adspaces-button').click();
  await page.getByText('Select an option').first().click();
  await page.locator('#current-monthly-revenue-dropdown-0').click();
  await page.getByTestId('next-button-from-current-monthly-revenue-button').click();
  await page.locator('#expected-monthly-revenue-dropdown').nth(1).click();
  await page.locator('#expected-monthly-revenue-dropdown-0').click();
  await page.getByTestId('next-button-from-expected-monthly-revenue-button').click();
  await page.getByTestId('input-primary-default').click();
  await page.getByTestId('input-primary-default').fill('4');
  await page.getByTestId('next-button-from-owned-ad-spaces-button').click();
});

function generateRandomGST() {
  const stateCode = String(Math.floor(Math.random() * 37) + 1).padStart(2, '0');
  const letters = "ABCDEFGHIJKLMNOPQRSTUVWXYZ";
  const randomLetters = Array.from({ length: 5 }, () => letters[Math.floor(Math.random() * letters.length)]).join("");
  const randomDigits = Math.floor(1000 + Math.random() * 9000);
  const lastLetter = letters[Math.floor(Math.random() * letters.length)];
  const pan = `${randomLetters}${randomDigits}${lastLetter}`;
  const entity = Math.floor(Math.random() * 9) + 1;
  const checksumChars = letters + "0123456789";
  const checksum = checksumChars[Math.floor(Math.random() * checksumChars.length)];
  return `${stateCode}${pan}${entity}Z${checksum}`;
}