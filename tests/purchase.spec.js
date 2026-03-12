const { test, expect } = require('@playwright/test');
const { LoginPage } = require('../pages/LoginPage');
const { ProductsPage } = require('../pages/ProductsPage');
const { CartPage } = require('../pages/CartPage');
const { CheckoutPage } = require('../pages/CheckoutPage');
const { OverviewPage } = require('../pages/OverviewPage');

test.describe('End-to-End Purchase Flow', () => {
  let loginPage, productsPage, cartPage, checkoutPage, overviewPage;

  test.beforeEach(async ({ page }) => {
    // Initialize Page Objects
    loginPage = new LoginPage(page);
    productsPage = new ProductsPage(page);
    cartPage = new CartPage(page);
    checkoutPage = new CheckoutPage(page);
    overviewPage = new OverviewPage(page);

    // Initial setup: Navigate and Login
    await loginPage.goto();
    await loginPage.login('standard_user', 'secret_sauce');
  });

  test('User should be able to purchase multiple items', async () => {
    // 1. Add first two products to the cart
    await productsPage.addItemToCart(0);
    await productsPage.addItemToCart(1);
    
    // Verify that buttons changed to "Remove"
    await expect(productsPage.inventoryItems.first().locator('button')).toHaveText('Remove');

    // 2. Go to cart and verify items
    await productsPage.navigateToCart();
    await expect(cartPage.cartItemQuantity.first()).toHaveText('1');

    // 3. Complete the checkout process
    await cartPage.clickCheckout();
    await checkoutPage.fillInformation('John', 'Doe', '12345');

    // 4. Final overview and finish
    await overviewPage.clickFinish();

    // 5. Assert order completion
    await expect(overviewPage.completeHeader).toHaveText('Thank you for your order!');
  });
});