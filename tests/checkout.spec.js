const { test, expect } = require('@playwright/test');

test.describe('Checkout Tests', () => {
  
  test.beforeEach(async ({ page }) => {
    // Login and add product to cart before each checkout test
    await page.goto('https://www.saucedemo.com/');
    await page.fill('#user-name', 'standard_user');
    await page.fill('#password', 'secret_sauce');
    await page.click('#login-button');
    await page.locator('[data-test="add-to-cart-sauce-labs-backpack"]').click();
    await page.click('.shopping_cart_link');
  });

  test('should complete checkout with valid information', async ({ page }) => {
    await page.click('#checkout');
    
    await page.fill('#first-name', 'John');
    await page.fill('#last-name', 'Doe');
    await page.fill('#postal-code', '12345');
    await page.click('#continue');
    
    await expect(page).toHaveURL(/.*checkout-step-two.html/);
    
    await page.click('#finish');
    await expect(page).toHaveURL(/.*checkout-complete.html/);
    
    const successMessage = await page.locator('.complete-header');
    await expect(successMessage).toHaveText('Thank you for your order!');
  });

  test('should show error with empty first name', async ({ page }) => {
    await page.click('#checkout');
    
    await page.fill('#first-name', '');
    await page.fill('#last-name', 'Doe');
    await page.fill('#postal-code', '12345');
    await page.click('#continue');
    
    const error = await page.locator('[data-test="error"]');
    await expect(error).toContainText('First Name is required');
  });

  test('should show error with empty last name', async ({ page }) => {
    await page.click('#checkout');
    
    await page.fill('#first-name', 'John');
    await page.fill('#last-name', '');
    await page.fill('#postal-code', '12345');
    await page.click('#continue');
    
    const error = await page.locator('[data-test="error"]');
    await expect(error).toContainText('Last Name is required');
  });

  test('should show error with empty postal code', async ({ page }) => {
    await page.click('#checkout');
    
    await page.fill('#first-name', 'John');
    await page.fill('#last-name', 'Doe');
    await page.fill('#postal-code', '');
    await page.click('#continue');
    
    const error = await page.locator('[data-test="error"]');
    await expect(error).toContainText('Postal Code is required');
  });
});