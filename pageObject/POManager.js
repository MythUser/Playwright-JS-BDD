import { LoginPage } from "./LoginPage.js";
import { DashBoardPage } from "./DashBoardPage.js";
import { MyCartPage } from "./MyCartPage.js";
import { OrdersReviewPage } from "./OrdersReviewPage.js";
import { OrdersHistoryPage } from "./OrdersHistoryPage.js";



 export class POManager {

    constructor(page){
        this.page = page;
        this.loginPage = new LoginPage(this.page);
        this.dashBoardPage = new DashBoardPage(this.page);
        this.ordersHistoryPage = new OrdersHistoryPage(this.page);
        this.ordersReviewPage  = new OrdersReviewPage(this.page)
        this.cartPage = new MyCartPage(this.page);
    }


   getLoginPage(){
        return this.loginPage;
    }

    getDashBoardPage(){
        return this.dashBoardPage;
    }

    getCartPage(){
        return this.cartPage;
    }

    getOrdersHistoryPage(){
        return this.ordersHistoryPage;
    }

    getOrdersReviewPage(){
        return this.ordersReviewPage;
    }

}