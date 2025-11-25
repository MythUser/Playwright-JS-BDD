import { test, expect } from '@playwright/test';
import { sign } from 'crypto';


test('First PlayWright test', async ({browser}) => {

    const context = await browser.newContext();
    const page = await context.newPage(); 

    const userName = page.locator("#username");
    const signIn = page.locator("#signInBtn");
    const cardTitles = page.locator(".card-body a");


    await page.goto("https://rahulshettyacademy.com/loginpagePractise/");
    console.log(await page.title());
    await userName.fill("rahulshetty");
    await page.locator("[name='password']").fill("learning");
    await signIn.click();
    console.log(await page.locator("[style*='block']").textContent()) // checking the error message that should be displayed
    await expect(page.locator("[style*='block']")).toContainText('Incorrect');
    await userName.fill("rahulshettyacademy");
    await signIn.click();

    // await cardTitles.first().textContent(); // first() is the first element if you have more elements for that locator
    // await cardTitles.nth(0).textContent(); // nth(0) also first element -> returns aray so 0 is the index for the 1st element
    //await page.waitForLoadState('networkidle');// this is the extra waiter that will wait for all data loaded on the page
    await cardTitles.first().waitFor(); // this is the extra waiter that will wait for all data loaded on the page ( another way to do it )
    // you will need to add that first() otherwie it fails because of too many options. YOu can also add last()
    const allTitles = await cardTitles.allTextContents(); // this will return all the elements from that locator, usually used for loops
    console.log(allTitles); // but playright will be fast and return an empty array, so we need a different waiter to get the actual array with info

});
 
//raio buttonn/drop downs/check boxes
test('UI Controls', async ({page}) => {

    await page.goto("https://rahulshettyacademy.com/loginpagePractise/");

    const userName = page.locator("#username");
    const signIn = page.locator("#signInBtn");
    const dropDown = page.locator("select.form-control");
    const documentLink = page.locator("[href*='documents-request']");

    await dropDown.selectOption("consult");
   // await page.pause() // opens playright inspector and pauses the page
   await page.locator(".radiotextsty").nth(1).click() // the locator has 3 options, by using this nth I am selecting option 2 which is index 1 and clicking on ot
   await page.locator("#okayBtn").click();
   // assertion
   await expect(page.locator(".radiotextsty").nth(1)).toBeChecked();
   await page.locator("#terms").click();
   await expect(page.locator("#terms")).toBeChecked() // box is checked
   await page.locator("#terms").uncheck() // this uncheck method will uncheck the box, it is a special method, but uncheck does not have assertion, but there is a way
   expect(await page.locator("#terms").isChecked()).toBeFalsy(); // this is saying that box is check to be false, maning should not be checked
// above, the expect comes before await, because the action is happening inside the brakets
   // blinking link step -> by checking attribute value
   await expect(documentLink).toHaveAttribute("class", "blinkingText");
   // clicking that link and checking a new page opening -> child window
});


// hard Test -> might have to rewatch 
test("Cild windows handler", async ({browser}) => {

    const context = await browser.newContext();
    const page = await context.newPage(); 
    const userName = page.locator("#username");

    await page.goto("https://rahulshettyacademy.com/loginpagePractise/");
    const documentLink = page.locator("[href*='documents-request']");

    // another context for another page -> multiple steps that need to go asyncronos we use promises
    const [newPage] = await Promise.all( // takes an array of promises, sp we list the steps we need
    [
        context.waitForEvent('page'), // this wait for is a listner and we put it before we click the page to open /adding awwait
        documentLink.click(), // new page is opened. 3 existing promises pending,rejected,fulfilled
    ]); // it will come off from this promise until all steps are fulfilled 

    const text = await newPage.locator(".red").textContent();
       
    // take just the email address from the entire string
    const arrayText = text.split("@");
    const domain = arrayText[1].split(" ")[0];

    // now write this domain into the first page input user name filed
    await page.locator("#username").fill(domain); // this will be on parent page right away, no need to do newPage
    console.log(await page.locator("#username").inputValue()); // this is for dynamic update

})

