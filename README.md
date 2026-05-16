# QA Automation - SauceDemo Test Suite

## Description
Automated test suite for SauceDemo e-commerce platform using Playwright.

## Tests Included
- **Login Tests**: Valid credentials, invalid credentials, empty fields, locked user
- **Cart Tests**: Add single product, add multiple products, remove product
- **Checkout Tests**: Complete checkout flow, validation errors (empty fields)
- **API Tests**: Mock data tests for GET, POST, PUT, DELETE operations

## Technologies
- Playwright (JavaScript)
- Node.js

## Setup
```bash
npm install
npx playwright install