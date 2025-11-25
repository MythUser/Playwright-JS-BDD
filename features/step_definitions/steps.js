import { When, Then, Given } from '@cucumber/cucumber';
import { POManager } from '../../pageObject/POManager.js';
import { test, expect } from '@playwright/test';
import * as playwright from '@playwright/test';



Given('I log in to Ecommerce applciation with {string} and {string}', { timeout: 100 * 1000 }, async function (userName, password) {

    const products = this.page.locator(".card-body");
    const loginPage = this.poManager.getLoginPage();
    await loginPage.goTo();
    await loginPage.validLogin(userName, password);
});

When('add {string} to the Cart', async function (productName) {
    this.dashBoardPage = this.poManager.getDashBoardPage();

    await this.dashBoardPage.searchProductAddCart(productName);
    await this.dashBoardPage.navigateToCart();

});

Then('verify {string} is displayed in Cart page', async function (productName) {
    const cartPage = this.poManager.getCartPage();
    await cartPage.verifyProductIsDisplayed(productName);
    await cartPage.checkOut();

});

When('enter valid details and Place the Order', async function () {

    const ordersReviewPage = this.poManager.getOrdersReviewPage();
    await ordersReviewPage.searchCountryAndSelect("ind", "India");
    const orderId = await ordersReviewPage.submitAndGetOrderId();
    console.log(orderId);

});

Then('Verify order is present in Order History', async function () {
    await this.dashBoardPage.navigateToOrders();
    const ordersHistoryPage = this.poManager.getOrdersHistoryPage();
    await ordersHistoryPage.searchOrdersAndSelect(orderId);
    expect(orderId.includes(await ordersHistoryPage.getOrderId())).toBeTruthy();

})