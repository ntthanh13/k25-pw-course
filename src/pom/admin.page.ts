import { Locator, Page } from "@playwright/test";
import { LoginPage } from "./login.page";
import { AddProductPage } from "./add-product.page";
import { ProductList } from "./product-list.page";

export class AdminPage {
    page: Page;
    boxAtAGlanceLoc: Locator;
    boxActivityLoc: Locator;
    boxNewsLoc: Locator;
    myAccountLoc: Locator;
    logoutBtnLoc: Locator;
    productMenuLoc: Locator;
    addProductBtnLoc: Locator;

    // Constructor
    constructor(page: Page) {
        this.page = page;
        this.boxAtAGlanceLoc = this.page.locator('//div[@aria-label="At a Glance"]');
        this.boxActivityLoc = this.page.locator('//div[@aria-label="Activity"]');
        this.boxNewsLoc = this.page.locator('//div[@aria-label="WordPress Events and News"]');
        this.myAccountLoc = this.page.locator('//li[@id="wp-admin-bar-my-account"]/a/img');
        this.logoutBtnLoc = this.page.locator('//li[@id="wp-admin-bar-logout"]');
        this.productMenuLoc = this.page.locator('//li[@id="menu-posts-product"]').getByRole('link', { name: "Products", exact: true });
        this.addProductBtnLoc = this.page.locator('//div[@id="wpbody-content"]').getByRole('link', { name: "Add new product", exact: true });
    }

    // Method
    async getPageUrl() {
        return this.page.url();
    }
    async logout() {
        await this.myAccountLoc.hover();
        await this.logoutBtnLoc.click();
        return new LoginPage(this.page);
    }
    async openProductListPage() {
        await this.productMenuLoc.click();
        return new ProductList(this.page);
    }
    async addNewProduct() {
        await this.addProductBtnLoc.click();
        return new AddProductPage(this.page);
    }
}