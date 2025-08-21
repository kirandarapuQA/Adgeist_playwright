import { test, expect } from '../../fixtures/login.fixture.js';

test('test', async ({ page }) => {
  
  
  await page.getByRole('link', { name: 'ADSPACES' }).waitFor({ state: 'visible' });
  await page.getByRole('link', { name: 'ADSPACES' }).click();
  await page.waitForLoadState('networkidle'); // optional but useful
  const adspaceRow = page.locator('tr', { hasText: 'Black Friday' });
  await adspaceRow.waitFor();
  await adspaceRow.scrollIntoViewIfNeeded();
  await adspaceRow.locator('#publisher-adspace-edit-button').click({ force: true });

 // await page.getByRole('row', { name: 'task-cover Sample Adspace' }).locator('#publisher-adspace-edit-button').click();
  await page.getByRole('textbox', { name: 'Adspace Name*' }).click();
  await page.getByRole('textbox', { name: 'Adspace Name*' }).fill('Black Friday123');
  await page.getByTestId('next-button-from-adspace-details-button').click();
  await page.getByRole('checkbox', { name: 'Vertical' }).click();
  await page.getByTestId('next-button-from-specifications-button').click();
  await page.getByTestId('button-tertiary-grayWithLightBorder').click();
  await page.getByRole('link', { name: 'ADSPACES' }).click();
  await page.getByRole('textbox', { name: 'Search' }).click();
  await page.getByRole('textbox', { name: 'Search' }).fill('sample adspace');
});