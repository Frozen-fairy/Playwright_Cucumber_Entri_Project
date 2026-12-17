@e2e
Feature: End to End shopping journeys
  As a customer of Automation Test Store
  I want to buy products in different ways
  So that the complete purchase journey works for every type of user

  Background:
    Given I am on the Automation Test Store home page

  @TC_E2E01 @smoke
  Scenario: Register a new account, search a product and place an order
    When I register a new account
    Then I should see the "accountCreated" message in the page header
    When I search for the "keyword" value from the test data
    Then I should see the search results with products
    When I open the first product on the page
    And I add the product to the cart
    Then I should see the "cartAdded" success popup
    And the cart should list all the added products with their quantities
    When I proceed to checkout
    And I select the shipping and payment methods
    Then the order summary should list all the added products with their quantities
    When I confirm the order
    Then I should see the "orderProcessed" message in the page header
    When I open the order history
    Then the new order should be listed in the order history

  @TC_E2E02 @smoke
  Scenario: Existing user buys a Makeup Lips product with quantity 2
    When I log in with the existing account
    Then I should see the "myAccount" message in the page header
    When I empty the cart if it has items
    And I open the "subCategory" sub menu under the "category" menu from the test data
    And I open the first product on the page
    And I set the product quantity to the "quantity" value from the test data
    And I add the product to the cart
    Then the cart should list all the added products with their quantities
    And the line total of product 1 should be price multiplied by quantity
    When I proceed to checkout
    And I select the shipping and payment methods
    Then the order summary should list all the added products with their quantities
    When I confirm the order
    Then I should see the "orderProcessed" message in the page header

  @TC_E2E03
  Scenario: Add products from two categories, edit the cart and place the order
    When I log in with the existing account
    Then I should see the "myAccount" message in the page header
    When I empty the cart if it has items
    And I open the "category1" menu from the test data
    And I open the first product on the page
    And I add the product to the cart
    And I open the "category2" menu from the test data
    And I open the first product on the page
    And I add the product to the cart
    Then the cart should list all the added products with their quantities
    When I update the quantity of product 1 to the "quantity" value from the test data
    Then the line total of product 1 should be price multiplied by quantity
    When I remove product 2 from the cart
    Then the cart should list all the added products with their quantities
    And the cart sub-total should equal the sum of all line totals
    When I proceed to checkout
    And I select the shipping and payment methods
    Then the order summary should list all the added products with their quantities
    When I confirm the order
    Then I should see the "orderProcessed" message in the page header

  @TC_E2E04
  Scenario: Buy a Specials product using the Euro currency
    When I log in with the existing account
    Then I should see the "myAccount" message in the page header
    When I empty the cart if it has items
    And I change the currency to the "currency" value from the test data
    And I open the Specials page
    And I open the first product on the page
    Then the product price should contain the "currencySymbol" symbol from the test data
    When I add the product to the cart
    Then the cart price of product 1 should contain the "currencySymbol" symbol from the test data
    And the cart price of product 1 should match the product page price
    When I proceed to checkout
    And I select the shipping and payment methods
    Then the order summary should contain the "currencySymbol" symbol from the test data
    When I confirm the order
    Then I should see the "orderProcessed" message in the page header

  @TC_E2E05 @smoke
  Scenario: Register during checkout, logout and login again
    When I open the "subCategory" sub menu under the "category" menu from the test data
    And I open the first product on the page
    And I add the product to the cart
    And I proceed to checkout
    And I choose the Register Account checkout option
    And I fill in and submit the registration form
    And I select the shipping and payment methods
    Then the order summary should list all the added products with their quantities
    When I confirm the order
    Then I should see the "orderProcessed" message in the page header
    When I log out
    Then I should see the "accountLogout" message in the page header
    When I log in with the account created in this scenario
    Then I should see the "myAccount" message in the page header