Feature: Ecommerce validations 

Scenario Outline: Placing the Order
    Given I log in to Ecommerce applciation with "<username>" and "<password>"
    When add "Zara Coat 3" to the Cart
    Then verify "Zara Coat 3" is displayed in Cart page
    When enter valid details and Place the Order
    Then Verify order is present in Order History

Examples: 
| username                   | password     |
| workbordeimihai@gmail.com  | Automation1  |
| invalid@gmail.com          | Invalid123   |
