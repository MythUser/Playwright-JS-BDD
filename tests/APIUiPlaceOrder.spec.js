import { test } from '@playwright/test';
import { ApiUtils } from '../utils/ApiUtils.js';

test.beforeAll(async ({ browser }) => {
    const context = await browser.newContext();
    const page = await context.newPage();

    await page.goto("https://rahulshettyacademy.com/client/#/auth/login");
    await page.locator("#userEmail").fill(email);
    await page.locator("#userPassword").fill("Automation1");
    await page.locator("[value='Login']").click();
    await page.waitForLoadState('networkidle');

    await context.storageState({ path: 'state.json' });
    let webContext = await browser.newContext({ storageState: 'state.json' })
})

