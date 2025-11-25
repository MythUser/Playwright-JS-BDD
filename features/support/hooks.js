import { test, expect } from '@playwright/test';
import * as playwright from '@playwright/test';
import { POManager } from '../../pageObject/POManager.js';
import { Before, After, BeforeStep, AfterStep, Status } from '@cucumber/cucumber';

Before(async function () {
    const browser = await playwright.chromium.launch({
        headless: false
    });
    const context = await browser.newContext();
    this.page = await context.newPage();

    this.poManager = new POManager(page);
});

BeforeStep(function () {

});

AfterStep(async function ({ result }) {
    if (result.status === Status.FAILED) {
        await this.page.screenshot({ path: 'screenshot1.png' });
    }
});

After(function () {
    console.log("Usually here we do the cleanup")
});