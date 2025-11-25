import { test, expect } from '@playwright/test';
import { POManager } from '../pageObject/POManager';

test("@Webst Client App Login", async ({ page }) => {

    const productName = 'ZARA COAT 3'
    const products = page.locator(".card-body");
    const userName = "workbordeimihai@gmail.com";
    const password = "Automation1";

    const poManager = new POManager(page);
    const loginPage = poManager.getLoginPage();
    await loginPage.goTo();
    await loginPage.validLogin(userName, password);
    const dashBoardPage = poManager.getDashBoardPage();

    await dashBoardPage.searchProductAddCart(productName);
    await dashBoardPage.navigateToCart();

    const cartPage = poManager.getCartPage();
    await cartPage.verifyProductIsDisplayed(productName);
    await cartPage.checkOut();

    const ordersReviewPage = poManager.getOrdersReviewPage();
    await ordersReviewPage.searchCountryAndSelect("ind", "India");
    const orderId = await ordersReviewPage.submitAndGetOrderId();
    console.log(orderId);
    await dashBoardPage.navigateToOrders();
    const ordersHistoryPage = poManager.getOrdersHistoryPage();
    await ordersHistoryPage.searchOrdersAndSelect(orderId);
    expect(orderId.includes(await ordersHistoryPage.getOrderId())).toBeTruthy();


})