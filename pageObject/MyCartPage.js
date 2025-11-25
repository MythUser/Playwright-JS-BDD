import { expect } from '@playwright/test';

export class MyCartPage {

    constructor(page){
        this.page = page;
        this.cartProducts = page.locator("div li").first();
        this.productsText = page.locator(".card-body b");
        this.cart = page.locator("[routerlink*='cart']")
        this.orders = page.locator("button[routerlink*='myorders']")
        this.checkOutButton = page.locator("text=Checkout");
        
    }

    async verifyProductIsDisplayed(productName){
        await this.cartProducts.waitFor();
        const bool = await this.getProductLocator(productName).isVisible();  
        expect(bool).toBeTruthy(); 
     }

    async checkOut(){
        await this.checkOutButton.click();
    }

    getProductLocator(productName){
        return this.page.locator("h3:has-text('"+ productName +"')");
    }

}