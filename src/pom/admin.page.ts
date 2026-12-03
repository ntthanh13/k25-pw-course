import { Locator, Page } from "@playwright/test";
import { LoginPage } from "./login.page";
import { AddProductPage } from "./add-product.page";
import { link } from "node:fs";

export class AdminPage {
    page: Page;
    boxAtAGlanceLoc: Locator;
    boxActivityLoc: Locator;
    boxNewsLoc: Locator;
    myAccountLoc: Locator;
    logoutBtnLoc: Locator;
    productMenuLoc: Locator;
    addProductBtnLoc: Locator;

    constructor(page: Page) {
        this.page = page;
        this.boxAtAGlanceLoc = this.page.locator('//div[@aria-label="At a Glance"]');
        this.boxActivityLoc = this.page.locator('//div[@aria-label="Activity"]');
        this.boxNewsLoc = this.page.locator('//div[@aria-label="WordPress Events and News"]');
        this.myAccountLoc = this.page.locator('//li[@id="wp-admin-bar-my-account"]/a/img');
        this.logoutBtnLoc = this.page.locator('li[@id="wp-admin-bar-logout"]');
        this.productMenuLoc = this.page.locator('//li[@id="menu-posts-product"]').getByRole('link', { name: "Products" });
        this.addProductBtnLoc = this.page.locator('//a[@href="https://ecom-dev.thuchanhtest.com/wp-admin/post-new.php?post_type=product"]');
    }

    async getPageUrl() {
        return this.page.url();
    }
    async logout() {
        await this.myAccountLoc.hover();
        await this.logoutBtnLoc.click();
        return new LoginPage(this.page);
    }
    async openProductPage() {
        await this.productMenuLoc.click();
    }
    async addNewProduct() {
        await this.addProductBtnLoc.click();
        return new AddProductPage(this.page);
    }
}