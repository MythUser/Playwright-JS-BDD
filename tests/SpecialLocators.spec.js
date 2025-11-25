import { test, expect } from '@playwright/test';

test("Playwright Special Locators", async ({ page }) => {
    await page.goto("https://rahulshettyacademy.com/angularpractice/");
    // check boxes and enable buttons
    await page.getByLabel("Check me out if you Love IceCreams!").click();
    await page.getByLabel("Employed").check(); // same as click method

    await page.getByLabel("Gender").selectOption("Female");
    // placeholder used for placeholder attributes
    await page.getByPlaceholder("Password").fill("AnyPass");
    // this will filter all the buttons on the page. also getting the button class then value submit(name)
    await page.getByRole("button", { name: 'Submit' }).click()
    // checking the text from the locator
    await page.getByText(" The Form has been submitted successfully!.").isVisible();
    // getting the link -> from the href
    await page.getByRole("link", { name: "Shop" }).click();
    // here we are getting all the options and filtering by the value we need ( isntead of using an array and running it in for loop)
    await page.locator("app-card").filter({ hasText: 'Nokia Edge' }).getByRole("button").click();
})