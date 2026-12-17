@component
Feature: Search component
  As a customer
  I want to search for products
  So that I can find what I need quickly

  @TC_COMP01
  Scenario: Search box returns related products
    Given I am on the Automation Test Store home page
    When I search for the "keyword" value from the test data
    Then I should see the search results with products
    When I search for the "noMatchKeyword" value from the test data
    Then I should see the "noResult" message on the search page