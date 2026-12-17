@integration
Feature: Cart integration
  As a logged in customer
  I want the product page, header cart and Cart page to agree
  So that I can trust the prices and totals I see

  @TC_INT01
  Scenario: Product page, header cart and Cart page show matching data
    Given I am on the Automation Test Store home page
    When I log in with the existing account
    Then I should see the "myAccount" message in the page header
    When I empty the cart if it has items
    And I open the "subCategory" sub menu under the "category" menu from the test data
    Then the header cart summary should show the "emptyCartText" text from the test data
    When I open the first product on the page
    And I add the product to the cart
    Then the header cart summary should show the total of the added products
    And the cart should list all the added products with their quantities
    And the cart price of product 1 should match the product page price
    When I update the quantity of product 1 to the "quantity" value from the test data
    Then the line total of product 1 should be price multiplied by quantity
    And the header cart summary should show the total of the added products