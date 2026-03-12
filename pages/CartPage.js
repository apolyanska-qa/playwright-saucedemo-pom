class CartPage {
  constructor(page) {
    this.page = page;
    this.checkoutButton = page.locator('#checkout'); 
    this.cartItemQuantity = page.locator('[data-test="item-quantity"]');
  }

  async clickCheckout() {
    await this.checkoutButton.click();
  }
}
module.exports = { CartPage };