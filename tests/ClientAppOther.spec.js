import { test, expect } from '@playwright/test';

test("@Webst Client App Login", async ({ page }) => {

    const productName = 'ZARA COAT 3'
    const products = page.locator(".card-body");
    const email = "workbordeimihai@gmail.com";

    await page.goto("https://rahulshettyacademy.com/client/#/auth/login");
    await page.getByPlaceholder("email@example.com").fill(email);
    await page.getByPlaceholder("enter your passsword").fill("Automation1");
    await page.getByRole('button', { name: 'Login' }).click();
    await page.waitForLoadState('networkidle');
    await page.locator(".card-body b").first().waitFor(); // waiting for at least 1 images to load -> avoiding delays

    await page.locator(".card-body").filter({ hasText: 'ZARA COAT 3' }).getByRole("button", { name: "Add To Cart" }).click();
    // li from css is listitem below. We are comming from the parent by role and then the button by role as well
    await page.getByRole("listitem").getByRole("button", { name: "Cart" }).click();
    await page.locator("div li").first().waitFor(); // just wait for is not working, to many items, so we used first() to wait for the 1st one to load

    await expect(page.getByText("ZARA COAT 3")).toBeVisible();
    await page.getByRole('button', { name: "Checkout" }).click();

    await page.getByPlaceholder("Select Country").pressSequentially("ind"); // press slowly method
    await page.getByRole("button", { name: "India" }).nth(1).click()

    expect(page.locator(".user__name [type='text']").first()).toHaveText(email);
    await page.locator(".action__submit ").click();

    await expect(page.locator(".hero-primary")).toHaveText(" Thankyou for the order. ");
    const orderId = await page.locator(".em-spacer-1 .ng-star-inserted").textContent();
    console.log(orderId);

    await expect(page.getByText("Thankyou for the order")).toBeVisible();

});