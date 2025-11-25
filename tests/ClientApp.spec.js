import { test, expect } from '@playwright/test';

test("@Webst Client App Login", async ({ page }) => {

    const productName = 'ZARA COAT 3'
    const products = page.locator(".card-body");
    const email = "workbordeimihai@gmail.com";

    await page.goto("https://rahulshettyacademy.com/client");
    await page.locator("#userEmail").fill(email);
    await page.locator("#userPassword").fill("Automation1");
    await page.locator("[value='Login']").click();
    await page.waitForLoadState('networkidle');
    await page.locator(".card-body b").first().waitFor(); // waiting for at least 1 images to load -> avoiding delays

    const titles = await page.locator(".card-body b").allTextContents();

    const count = await products.count();
    for (let i = 0; i < count; i++) {
        if (await products.nth(i).locator("b").textContent() === productName) {
            // add the product to card
            await products.nth(i).locator('text= Add To Cart').click();
            // await products.nth(i).getByRole('button', { name: 'Add To Cart' }).click(); //this is not working either 
            break; // why we use break?
        }
    }

    await page.locator("[routerlink*='cart']").click();
    await page.locator("div li").first().waitFor(); // just wait for is not working, to many items, so we used first() to wait for the 1st one to load

    const bool = await page.locator("h3:has-text('ZARA COAT 3')").isVisible();
    expect(bool).toBeTruthy();
    // await page.pause();
    await page.locator("text=Checkout").click();

    await page.locator("[placeholder='Select Country']").pressSequentially("ind") // pressSeq method is to type slowly 
    const dropdown = page.locator(".ta-results");
    await dropdown.waitFor();
    const optionsCount = await dropdown.locator("button").count(); // here we are searching for button element withing the previous element option from line 35

    for (let i = 0; i < optionsCount; i++) {
        const text = await dropdown.locator("button").nth(i).textContent(); // writing the 2nd value in text variable
        if (text === " India") { // if text is equal to what we want
            await dropdown.locator("button").nth(i).click(); //we use the same locator and this time we click on it 
            break;
        }
    }

    expect(page.locator(".user__name [type='text']").first()).toHaveText(email);
    await page.locator(".action__submit ").click();

    await expect(page.locator(".hero-primary")).toHaveText(" Thankyou for the order. ");
    const orderId = await page.locator(".em-spacer-1 .ng-star-inserted").textContent();
    console.log(orderId);

    await page.locator("button[routerlink*='myorders']").click();

    // here we will add all the orderIds in an array and seelct the one needed

    await page.locator("tbody").waitFor();
    const rows = await page.locator("tbody tr");

    for (let i = 0; i < await rows.count(); i++) {
        const rowOrderId = await rows.nth(i).locator("th").textContent();
        if (orderId.includes(rowOrderId)) {
            await rows.nth(i).locator("button").first().click();
            break;
        }
    }

    const orderIdDetails = await page.locator(".col-text").textContent();
    expect(orderId.includes(orderIdDetails)).toBeTruthy();

    //this is the way I did it with a single locator and single orderId
    //await expect(page.locator("tbody tr")).toHaveText("6905a040f669d6cb0a39badb")

})