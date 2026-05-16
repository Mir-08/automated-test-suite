// pages/inventoryPage.js
class InventoryPage {
  constructor(page) {
    this.page = page;
    this.productTitle = '.inventory_item_name';
    this.addToCartButton = (productName) => `button[name="add-to-cart-${this.slugify(productName)}"]`;
    this.cartBadge = '.shopping_cart_badge';
    this.cartLink = '.shopping_cart_link';
  }

  slugify(text) {
    return text.toLowerCase().replace(/ /g, '-');
  }

  async addProductToCart(productName) {
    const buttonSelector = `button[id="add-to-cart-${this.slugify(productName)}"]`;
    await this.page.click(buttonSelector);
  }

  async getCartCount() {
    const badge = await this.page.locator(this.cartBadge);
    if (await badge.count() === 0) return 0;
    return parseInt(await badge.textContent());
  }

  async goToCart() {
    await this.page.click(this.cartLink);
  }
}

module.exports = { InventoryPage };