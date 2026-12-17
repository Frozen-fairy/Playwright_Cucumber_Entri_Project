@negative
Feature: Login negative testing
  As the store owner
  I want wrong passwords to be rejected
  So that customer accounts stay safe

  @TC_NEG01
  Scenario: User cannot log in with a wrong password
    Given I am on the Automation Test Store home page
    When I open the login page
    And I log in with the registered login name and the "wrongPassword" value from the test data
    Then I should see the "loginError" error popup
    And I should stay on the login page without being logged in