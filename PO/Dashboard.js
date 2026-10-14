class Dashboard {
  constructor(page) {
    this.page = page;
    this.cartButton = page.locator("[routerlink='/dashboard/cart']");
    this.checkout = page.getByRole("button", { name: "Checkout" });
  }

  async addToCart(productName) 
  {
    await this.page
      .locator(".card-body")
      .filter({ hasText: productName })
      .getByRole("button", { name: "Add To Cart" })
      .click();
  }

  async validCart(productName) 
  {
    await this.cartButton.click();
    await this.page.locator("h3", { hasText: productName }).waitFor();
    await this.checkout.click();
  }
}
module.exports = { Dashboard };