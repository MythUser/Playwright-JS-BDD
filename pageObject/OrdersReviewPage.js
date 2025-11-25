import { expect } from '@playwright/test';
export class OrdersReviewPage{

    constructor(page){
        this.page = page;
        this.country = page.locator("[placeholder='Select Country']");
        this.dropdown = page.locator(".ta-results");
        this.emailId = page.locator(".user__name [type='text']");
        this.submit = page.locator(".action__submit ");
        this.orderConfirmationText = page.locator(".hero-primary");
        this.orderId =  page.locator(".em-spacer-1 .ng-star-inserted");
    }

    async searchCountryAndSelect(countryCode, countryName){
        await this.country.type(countryCode, {delay:100});
        await this.dropdown.waitFor();

        const optionsCount = await this.dropdown.locator("button").count();

        for(let i = 0; i < optionsCount; i++){
            const optionLocator = this.dropdown.locator("button").nth(i);
            const text = await optionLocator.textContent();
           if(text.trim() === countryName){
                await optionLocator.click(); 
                break;
            }
        }

    }

    async verifyEmailId(userName){
        await expect(this.emailId).toHaveText(userName);
    }

    async submitAndGetOrderId(){
        await this.submit.click();
        await expect(this.orderConfirmationText).toHaveText(" Thankyou for the order. ");
        return await this.orderId.textContent();
    }

}