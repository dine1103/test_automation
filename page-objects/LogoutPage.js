const BaseLib = require('../lib/baseLib');

class LogoutPage extends BaseLib {
  constructor(page) {
    super(page);
    
    // Selectors for logout functionality
    this.selectors = {
      // Hamburger menu (3 lines icon)
      hamburgerMenu: '//button[@id="react-burger-menu-btn"]',
      
      // Logout link in sidebar menu
      logoutLink: '//a[@id="logout_sidebar_link"]',
      
      // Close sidebar button (X button)
      closeSidebar: '//button[@id="react-burger-cross-btn"]',
      
      // Sidebar menu container
      sidebarMenu: '//div[@class="bm-menu"]',
      
      // Login form elements (to verify we're back on login page)
      loginForm: '//div[@class="login-box"]',
      usernameInput: '//input[@data-test="username"]',
      passwordInput: '//input[@data-test="password"]',
      loginButton: '//input[@data-test="login-button"]',
      
      // Cart elements (to verify cart is cleared)
      cartBadge: '//span[@class="shopping_cart_badge"]',
      cartIcon: '//a[@class="shopping_cart_link"]'
    };
  }

  /**
   * Click the hamburger menu (3 lines icon) to open sidebar
   */
  async openSidebarMenu() {
    await this.clickElement(this.selectors.hamburgerMenu);
    // Wait for sidebar to be visible
    await this.waitForElement(this.selectors.sidebarMenu);
  }

  /**
   * Click logout link in the sidebar menu
   */
  async clickLogoutLink() {
    await this.clickElement(this.selectors.logoutLink);
  }

  /**
   * Close the sidebar menu
   */
  async closeSidebarMenu() {
    await this.clickElement(this.selectors.closeSidebar);
  }

  /**
   * Complete logout process: open sidebar -> click logout
   */
  async performLogout() {
    await this.openSidebarMenu();
    await this.clickLogoutLink();
  }

  /**
   * Check if we're on the login page by verifying login form is visible
   */
  async isOnLoginPage() {
    return await this.isElementVisible(this.selectors.loginForm);
  }

  /**
   * Check if login form elements are present
   */
  async isLoginFormVisible() {
    const usernameVisible = await this.isElementVisible(this.selectors.usernameInput);
    const passwordVisible = await this.isElementVisible(this.selectors.passwordInput);
    const loginButtonVisible = await this.isElementVisible(this.selectors.loginButton);
    
    return usernameVisible && passwordVisible && loginButtonVisible;
  }

  /**
   * Get current page URL
   */
  async getCurrentUrl() {
    return this.page.url();
  }

  /**
   * Check if cart badge is visible (should be hidden when logged out)
   */
  async isCartBadgeVisible() {
    return await this.isElementVisible(this.selectors.cartBadge);
  }

  /**
   * Check if cart icon is visible
   */
  async isCartIconVisible() {
    return await this.isElementVisible(this.selectors.cartIcon);
  }

  /**
   * Navigate to inventory page directly (should redirect to login if not authenticated)
   */
  async navigateToInventoryDirectly() {
    await this.page.goto('https://www.saucedemo.com/inventory.html', { 
      waitUntil: 'networkidle',
      timeout: 30000 
    });
  }

  /**
   * Get page title
   */
  async getPageTitle() {
    return await this.page.title();
  }
}

module.exports = LogoutPage;