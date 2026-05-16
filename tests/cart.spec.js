const { test, expect } = require('@playwright/test');

test.describe('Cart Tests', () => {
  
  test.beforeEach(async ({ page }) => {
    // Login before each cart test
    await page.goto('https://www.saucedemo.com/');
    await page.fill('#user-name', 'standard_user');
    await page.fill('#password', 'secret_sauce');
    await page.click('#login-button');
    await expect(page).toHaveURL(/.*inventory.html/);
  });

  test('should add one product to cart', async ({ page }) => {
    // Add first product
    await page.locator('[data-test="add-to-cart-sauce-labs-backpack"]').click();
    
    // Verify cart badge shows 1
    const cartBadge = await page.locator('.shopping_cart_badge');
    await expect(cartBadge).toHaveText('1');
  });

  test('should add multiple products to cart', async ({ page }) => {
    // Add two products
    await page.locator('[data-test="add-to-cart-sauce-labs-backpack"]').click();
    await page.locator('[data-test="add-to-cart-sauce-labs-bike-light"]').click();
    
    // Verify cart badge shows 2
    const cartBadge = await page.locator('.shopping_cart_badge');
    await expect(cartBadge).toHaveText('2');
  });

  test('should remove product from cart', async ({ page }) => {
    // Add product
    await page.locator('[data-test="add-to-cart-sauce-labs-backpack"]').click();
    
    // Go to cart
    await page.click('.shopping_cart_link');
    await expect(page).toHaveURL(/.*cart.html/);
    
    // Verify product is in cart
    const cartItem = await page.locator('.cart_item');
    await expect(cartItem).toBeVisible();
    
    // Remove product
    await page.click('[data-test="remove-sauce-labs-backpack"]');
    
    // Verify cart is empty
    await expect(page.locator('.cart_item')).toHaveCount(0);
  });
});