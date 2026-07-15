import { test, expect, USERS } from '../fixtures.js';

test.describe('Checkout', () => {
  test.beforeEach(async ({ loginPage, inventoryPage }) => {
    await loginPage.goto();
    await loginPage.login(USERS.standard.username, USERS.standard.password);
    await inventoryPage.addItemToCart('Sauce Labs Backpack');
    await inventoryPage.addItemToCart('Sauce Labs Bike Light');
    await inventoryPage.cartLink.click();
  });

  test('completing checkout with valid info shows the confirmation page', async ({
    page,
    cartPage,
    checkoutPage,
  }) => {
    await cartPage.checkoutButton.click();
    await checkoutPage.fillInfo('Festina', 'Sallahi', '12345');
    await checkoutPage.finish();

    await expect(checkoutPage.completeHeader).toHaveText('Thank you for your order!');
    await expect(page).toHaveURL(/checkout-complete.html/);
  });

  test('checkout total equals subtotal plus tax', async ({ cartPage, checkoutPage }) => {
    await cartPage.checkoutButton.click();
    await checkoutPage.fillInfo('Festina', 'Sallahi', '12345');

    const subtotalText = await checkoutPage.summarySubtotal.textContent();
    const totalText = await checkoutPage.summaryTotal.textContent();
    const subtotal = parseFloat(subtotalText.replace('Item total: $', ''));
    const total = parseFloat(totalText.replace('Total: $', ''));

    expect(total).toBeGreaterThan(subtotal);
    expect(total).toBeCloseTo(subtotal * 1.08, 1);
  });

  test('missing postal code blocks checkout with an error', async ({ cartPage, checkoutPage }) => {
    await cartPage.checkoutButton.click();
    await checkoutPage.firstNameInput.fill('Festina');
    await checkoutPage.lastNameInput.fill('Sallahi');
    await checkoutPage.continueButton.click();

    await expect(checkoutPage.errorMessage).toContainText('Postal Code is required');
  });
});
