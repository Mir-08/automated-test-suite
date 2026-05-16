// pages/cartPage.js
class CartPage {
  constructor(page) {
    this.page = page;
    this.cartItem = '.cart_item';
    this.checkoutButton = '#checkout';
    this.removeButton = (productName) => `button[name="remove-${this.slugify(productName)}"]`;
  }

  slugify(text) {
    return text.toLowerCase().replace(/ /g, '-');
  }

  async getCartItemCount() {
    return await this.page.locator(this.cartItem).count();
  }

  async removeProduct(productName) {
    await this.page.click(this.removeButton(productName));
  }

  async proceedToCheckout() {
    await this.page.click(this.checkoutButton);
  }
}

module.exports = { CartPage };