class OverviewPage {
  constructor(page) {
    this.page = page;
    this.finishButton = page.locator('[data-test="finish"]');
    this.completeHeader = page.locator('[data-test="complete-header"]');
  }

  async clickFinish() {
    await this.finishButton.click();
  }
}
module.exports = { OverviewPage };