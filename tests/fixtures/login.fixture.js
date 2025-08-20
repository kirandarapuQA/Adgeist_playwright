// fixtures/login.fixture.js
import { test as base, expect } from '@playwright/test';

// Extend the base test to include login
export const test = base.extend({
  page: async ({ page }, use) => {
    // Perform login before any test using this fixture
    await page.goto('http://beta.adgeist.ai/login');

    await page.getByRole('textbox', { name: 'Email Address' }).fill('kiran@thealteroffice.com');
    await page.getByRole('textbox', { name: 'Password' }).fill('Amma@2747');

    const loginButton = await page.waitForSelector('#login-submit-button', { state: 'visible' });
    const isDisabled = await loginButton.getAttribute('disabled');
    expect(isDisabled).toBeNull();
    await loginButton.click();

    await page.waitForURL('http://beta.adgeist.ai/dashboard');

    await use(page); // give the logged-in page to the test
  }
});

export { expect } from '@playwright/test';
