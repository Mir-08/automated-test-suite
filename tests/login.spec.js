const { test, expect } = require('@playwright/test');

test.describe('Login Tests', () => {
  
  test('should login with valid credentials', async ({ page }) => {
    await page.goto('https://www.saucedemo.com/');
    await page.fill('#user-name', 'standard_user');
    await page.fill('#password', 'secret_sauce');
    await page.click('#login-button');
    
    await expect(page).toHaveURL(/.*inventory.html/);
  });

  test('should show error with invalid credentials', async ({ page }) => {
    await page.goto('https://www.saucedemo.com/');
    await page.fill('#user-name', 'wrong_user');
    await page.fill('#password', 'wrong_pass');
    await page.click('#login-button');
    
    const error = await page.locator('[data-test="error"]');
    await expect(error).toContainText('Username and password do not match');
  });

  test('should show error with empty username', async ({ page }) => {
    await page.goto('https://www.saucedemo.com/');
    await page.fill('#password', 'secret_sauce');
    await page.click('#login-button');
    
    const error = await page.locator('[data-test="error"]');
    await expect(error).toContainText('Username is required');
  });

  test('should show error with empty password', async ({ page }) => {
    await page.goto('https://www.saucedemo.com/');
    await page.fill('#user-name', 'standard_user');
    await page.click('#login-button');
    
    const error = await page.locator('[data-test="error"]');
    await expect(error).toContainText('Password is required');
  });

  test('should show locked out user error', async ({ page }) => {
    await page.goto('https://www.saucedemo.com/');
    await page.fill('#user-name', 'locked_out_user');
    await page.fill('#password', 'secret_sauce');
    await page.click('#login-button');
    
    const error = await page.locator('[data-test="error"]');
    await expect(error).toContainText('Sorry, this user has been locked out');
  });
});