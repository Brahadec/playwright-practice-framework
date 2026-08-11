Feature: Login functionality

  Scenario Outline: Data driven login test
    Given I am on the login page
    When I enter username "<username>" and password "<password>"
    Then I should see the message "<message>"

    Examples:
      | username | password             | message                  |
      | tomsmith | SuperSecretPassword! | Welcome to the Secure Area |
      | tomsmith | WrongPassword!       | Your username is invalid! |