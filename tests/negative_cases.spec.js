const { test, expect } = require('@playwright/test');
const { LoginPage } = require('../pages/LoginPage');
const { ProductsPage } = require('../pages/ProductsPage');
const { CartPage } = require('../pages/CartPage');
const { CheckoutPage } = require('../pages/CheckoutPage');

test.describe('Negative Scenarios & Validation Errors', () => {
  let loginPage, productsPage, cartPage, checkoutPage;

  test.beforeEach(async ({ page }) => {
    
    // Initialize all necessary page objects
    loginPage = new LoginPage(page);
    productsPage = new ProductsPage(page);
    cartPage = new CartPage(page);
    checkoutPage = new CheckoutPage(page);

    await loginPage.goto();
  });

  test('Should show error message with locked out user', async () => {
    await loginPage.login('locked_out_user', 'secret_sauce');
    await expect(loginPage.errorMessage).toContainText('Sorry, this user has been locked out.');
  });

  test('Should show error message with non-existing user', async () => {
    await loginPage.login('random_string', 'secret_sauce');
    await expect(loginPage.errorMessage).toContainText('Username and password do not match');
  });

  test('Should show error message with missing login credentials', async () => {
    await loginPage.login('', '');
    await expect(loginPage.errorMessage).toContainText('Username is required');
  });

  test('Should show error when checkout information is missing', async () => {

    // Step 1: Login and add an item (cannot checkout empty cart properly)
    await loginPage.login('standard_user', 'secret_sauce');
    await productsPage.addItemToCart(0);
    await productsPage.navigateToCart();

    // Step 2: Proceed to checkout
    await cartPage.clickCheckout();
    
    // Step 3: Try to continue without filling data
    await checkoutPage.fillInformation('','','');
    
    // Step 4: Verify validation error (assuming errorMessage locator is same)
    await expect(loginPage.errorMessage).toContainText('First Name is required');
  });
});