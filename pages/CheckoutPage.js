class CheckoutPage {
  constructor(page) {
    this.page = page;

    this.inputFirstName = page.locator('[data-test="firstName"]'); 
    this.inputLastName = page.locator('[data-test="lastName"]'); 
    this.inputPostalCode = page.locator('[data-test="postalCode"]'); 
    this.continueButton = page.locator('[data-test="continue"]');
    this.errorMessage = page.locator('[data-test="error"]');
  }

  async fillInformation(firstName, lastName, postalCode) {
    await this.inputFirstName.fill(firstName);
    await this.inputLastName.fill(lastName);
    await this.inputPostalCode.fill(postalCode);
    await this.continueButton.click();
  }
}
module.exports = { CheckoutPage };