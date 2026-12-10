import { test, expect, Locator } from '@playwright/test';

test.describe('Login tests', () => {
  let emailInput: Locator;

  test.beforeEach(async ({ page }) => {
    emailInput = page.getByTestId('cs-login-email').getByRole('textbox');
  });

  test('login form is visible', async ({ page }) => {
    await page.goto('/login');

    // Expect all login elements are visible.
    await expect(emailInput).toBeVisible();
    await expect(page.getByTestId('cs-login-password')).toBeVisible();
    await expect(page.getByTestId('cs-login-submit')).toBeVisible();
  });

  test('login submit is accepted with valid user', async ({ page }) => {
    await page.goto('/login');

    await emailInput.fill('john@example.com');
    await page.getByTestId('cs-login-password').getByRole('textbox').fill('password123');
    await page.getByTestId('cs-login-submit').click();

    // Expect user is redirected to the dashboard.
    await expect(page).toHaveURL('/dashboard');
  });
  test('invalid login shows an error', async ({ page }) => {
    await page.goto('/login');

    // Login with empty email and password
    await page.getByTestId('cs-login-submit').click();

    // Expect an error is displayed
    await expect(emailInput).toHaveJSProperty('validationMessage', 'Please fill out this field.');
  });
});