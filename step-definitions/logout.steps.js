const { Given, When, Then } = require('@cucumber/cucumber');
const { expect } = require('@playwright/test');
const LogoutPage = require('../page-objects/LogoutPage');
const InventoryPage = require('../page-objects/InventoryPage');
const CartPage = require('../page-objects/CartPage');
const DataHelper = require('../lib/utils/data-helper');
const { logAction, logVerify, logInfo } = require('../lib/log');

let logoutPage;
let inventoryPage;
let cartPage;
let testSiteData;

// Background steps are handled by authentication.steps.js


// Logout specific steps
When('I click the logout button', { timeout: 300000 }, async function () {
  const logoutPage = new LogoutPage(this.page);
  logoutPage = new LogoutPage(this.page);
  
  logAction('Click logout button (hamburger menu -> logout)');
  await logoutPage.performLogout();
  logVerify('Successfully clicked logout button');
});

When('I click the logout button from cart page', async function () {
  logoutPage = new LogoutPage(this.page);
  
  logAction('Click logout button from cart page');
  await logoutPage.performLogout();
  logVerify('Successfully clicked logout button from cart page');
});

Then('I should be redirected to the login page', async function () {
  const currentURL = this.page.url();
  const testSiteData = DataHelper.loadTestData('testSite.json');
  const expectedURL = testSiteData.environments.testEnv.baseUrl;
  
  logVerify(`Should be redirected to login page`);
  logInfo(`Expected URL: ${expectedURL}`);
  logInfo(`Current URL: ${currentURL}`);
  logInfo(`Match Result: ${currentURL === expectedURL ? '✓ PASS' : '✗ FAIL'}`);
  
  await expect(this.page).toHaveURL(expectedURL);
});

Then('I should see the login form', async function () {
  logoutPage = new LogoutPage(this.page);
  
  logVerify('Login form should be visible');
  const isLoginFormVisible = await logoutPage.isLoginFormVisible();
  
  logInfo(`Login form visible: ${isLoginFormVisible ? '✓ PASS' : '✗ FAIL'}`);
  expect(isLoginFormVisible).toBe(true);
});

Then('I should not be able to access the inventory page directly', async function () {
  logoutPage = new LogoutPage(this.page);
  
  logAction('Try to access inventory page directly');
  await logoutPage.navigateToInventoryDirectly();
  
  const currentURL = this.page.url();
  const testSiteData = DataHelper.loadTestData('testSite.json');
  const expectedURL = testSiteData.environments.testEnv.baseUrl;
  
  logVerify('Should be redirected back to login page');
  logInfo(`Expected URL: ${expectedURL}`);
  logInfo(`Current URL: ${currentURL}`);
  logInfo(`Match Result: ${currentURL === expectedURL ? '✓ PASS' : '✗ FAIL'}`);
  
  expect(currentURL).toBe(expectedURL);
});

Then('the cart should be cleared', async function () {
  logoutPage = new LogoutPage(this.page);
  
  logVerify('Cart should be cleared after logout');
  
  // Check if cart badge is visible (should be hidden)
  const isCartBadgeVisible = await logoutPage.isCartBadgeVisible();
  logInfo(`Cart badge visible: ${isCartBadgeVisible ? '✗ FAIL' : '✓ PASS'}`);
  expect(isCartBadgeVisible).toBe(false);
  
  // Check if cart icon is visible (should be hidden)
  const isCartIconVisible = await logoutPage.isCartIconVisible();
  logInfo(`Cart icon visible: ${isCartIconVisible ? '✗ FAIL' : '✓ PASS'}`);
  expect(isCartIconVisible).toBe(false);
});

// Additional steps for cart scenarios
Given('I am on the inventory page', async function () {
  inventoryPage = new InventoryPage(this.page);
  
  logAction('Verify we are on inventory page');
  const currentURL = this.page.url();
  const expectedPattern = /.*inventory.html/;
  
  logVerify(`URL matches inventory pattern`);
  logInfo(`Current URL: ${currentURL}`);
  logInfo(`Match Result: ${expectedPattern.test(currentURL) ? '✓ PASS' : '✗ FAIL'}`);
  expect(currentURL).toMatch(expectedPattern);
});

