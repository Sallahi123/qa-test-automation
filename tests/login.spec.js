import { test, expect, USERS } from '../fixtures.js';

test.describe('Login', () => {
  test('standard user can log in and reach the inventory page', async ({ page, loginPage }) => {
    await loginPage.goto();
    await loginPage.login(USERS.standard.username, USERS.standard.password);

    await expect(page).toHaveURL(/inventory.html/);
    await expect(page.locator('.inventory_list')).toBeVisible();
  });

  test('locked out user sees an error message', async ({ page, loginPage }) => {
    await loginPage.goto();
    await loginPage.login(USERS.lockedOut.username, USERS.lockedOut.password);

    await expect(loginPage.errorMessage).toBeVisible();
    await expect(loginPage.errorMessage).toContainText('locked out');
    await expect(page).toHaveURL('https://www.saucedemo.com/');
  });

  test('empty credentials show a required-field error', async ({ page, loginPage }) => {
    await loginPage.goto();
    await loginPage.loginButton.click();

    await expect(loginPage.errorMessage).toContainText('Username is required');
  });

  test('wrong password shows a generic authentication error', async ({ page, loginPage }) => {
    await loginPage.goto();
    await loginPage.login(USERS.standard.username, 'wrong_password');

    await expect(loginPage.errorMessage).toContainText('do not match');
  });
});
