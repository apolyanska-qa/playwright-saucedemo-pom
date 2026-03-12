class ProductsPage {
  constructor(page) {
    this.page = page;
    this.inventoryItems = page.locator('.inventory_item');
    this.cartIcon = page.locator('.shopping_cart_link');
    this.pageTitle = page.locator('.title');
  }

  async addItemToCart(index) {
    // Selects the "Add to cart" button of a specific item by index
    const button = this.inventoryItems.nth(index).locator('button');
    await button.click();
  }

  async navigateToCart() {
    await this.cartIcon.click();
  }
}
module.exports = { ProductsPage };