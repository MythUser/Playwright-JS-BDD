import { test, expect } from '@playwright/test';

test("Popup Validations", async ({ page }) => {

    // navigation back and forth between pages
    await page.goto("https://rahulshettyacademy.com/AutomationPractice/");
    // await page.goto("http://google.com");
    // await page.goBack();
    // await page.goForward();
    await expect(page.locator("#displayed-text")).toBeVisible();
    await page.locator("#hide-textbox").click();
    await expect(page.locator("#displayed-text")).toBeHidden();

    // deal with pop up ( dialog) that block your screen
    page.on('dialog', dialog => dialog.accept()); // accepting the pop up
    /// page.on('dialog', dialog => dialog.dismiss()); // dismisses the pop up

    await page.locator("#confirmbtn").click();

    //hover on a button that will show a drop down
    await page.locator("#mousehover").hover();

    // access iframes
    const framesPage = page.frameLocator("#courses-iframe");
    await framesPage.locator("li a[href*='lifetime-access']:visible").click(); // the visible part is focusing on the visible locator 
    const textCheck = await framesPage.locator(".text h2").textContent();
    console.log(textCheck.split(" ")[1]);

});

test("Screenshot & Visual Comparision", async ({page}) => {

    await page.goto("https://rahulshettyacademy.com/AutomationPractice/");
    await expect(page.locator("#displayed-text")).toBeVisible();
    // take screenshot of specific area
    await page.locator("#displayed-text").screenshot({path: 'partialScreenshot.png'})
    await page.locator("#hide-textbox").click();
    // take a screenshot of entire page -> give the path where to store it 
    //await page.screenshot({path: 'screenshot.png'});


    await expect(page.locator("#displayed-text")).toBeHidden();
});

// compare a screenshot taken on different days -> it will create a folder in test with the first screenshot, and then compare with other from different future days
test.only('Compare screenshot on time difference', async ({page}) => {
    await page.goto("https:google.com/");
    expect(await page.screenshot()).toMatchSnapshot('landing.png');

});