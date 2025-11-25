import { test, expect } from "@playwright/test";

test("Calendar validations", async ({ page }) => {

    const monthNumber = "6";
    const date = "15";
    const year = "2027";
    const expectedList = [monthNumber, date, year]

    await page.goto("https://rahulshettyacademy.com/seleniumPractise/#/offers");
    await page.locator(".react-date-picker__inputGroup").click();
    await page.locator(".react-calendar__navigation__label").click();
    await page.locator(".react-calendar__navigation__label").click();
    await page.getByText(year).click();
    // maping the month number with the month name. monthNumber -1 because nth is an array and takes all the monts.Month 6 is june but in nth it will be 5, se we write -1
    await page.locator(".react-calendar__year-view__months__month").nth(Number(monthNumber) - 1).click();

    //here we used the XPATH Not css, and the date variable from above into our XPATH 
    await page.locator("//abbr[text()='" + date + "']").click();

    // assertion
    const inputs = page.locator(".react-date-picker__inputGroup input");
    //create a for loop to compare the values from the locator with what we have on top
    for (let i = 0; i < expectedList.length; i++) {
        const value = await inputs.nth(i).inputValue();
        expect(value).toEqual(expectedList[i]);
    }
})