import { Page, Locator } from "@playwright/test";

export class ProductList {
    page: Page;
    productListTableLoc: Locator;

    // Constructor
    constructor(page: Page) {
        this.page = page;
        this.productListTableLoc = this.page.locator('//tbody[@id="the-list"]');
    }

    // Method
    getProductRow(productName: string) {
        return this.page.locator(`//tr[contains(@class,"type-product")][.//a[@class="row-title"][contains(normalize-space(), "${productName}")]]`).first();
    }

    async moveProductToTrash(productName: string) {
        const row = this.getProductRow(productName);
        await row.hover();
        await row.locator('//span[@class="trash"]/a').click();
    }
}