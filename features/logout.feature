Feature: User Logout
  As a logged-in user
  I want to be able to logout from the SauceDemo application
  So that I can securely end my session

  Background:
    Given I am on the SauceDemo login page
    And I login as "standardUser"
    And I should be redirected to the inventory page

  @logout @smoke
  Scenario: Successful logout from inventory page
    When I click the logout button
    Then I should be redirected to the login page
    And I should see the login form

  @logout @smoke  
  Scenario: Logout and verify session is cleared
    When I click the logout button
    Then I should be redirected to the login page
    And I should not be able to access the inventory page directly

  @logout @demo
  Scenario: Logout from cart page
    Given I am on the inventory page
    And I add the following products to cart:
      | Product Name                |
      | Sauce Labs Backpack         |
      | Sauce Labs Bike Light       |
    And I open the shopping cart
    When I click the logout button from cart page
    Then I should be redirected to the login page
    And the cart should be cleared