import { test, expect } from '@playwright/test';

test("Network request interception", async ({page}) => {

    const productName = 'ZARA COAT 3'
    const products = page.locator(".card-body");
    const email = "workbordeimihai@gmail.com";

    await page.goto("https://rahulshettyacademy.com/client/#/auth/login");
    await page.getByPlaceholder("email@example.com").fill(email);
    await page.getByPlaceholder("enter your passsword").fill("Automation1");
    await page.getByRole('button', { name: 'Login' }).click();
    await page.waitForLoadState('networkidle');
    await page.locator(".card-body b").first().waitFor();


    await page.route("https://rahulshettyacademy.com/api/ecom/order/get-orders-details?id=*");

    // intercept request calls
    route => route.continue({url: "https://rahulshettyacademy.com/api/ecom/order/get-orders-details?id=6918e4bf5008f6a909218324"});
    await page.locator("button:has-text('View')").first().click();
})