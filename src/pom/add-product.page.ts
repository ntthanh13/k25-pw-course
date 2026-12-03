import { Locator, Page } from "@playwright/test";


export class AddProductPage {
    page: Page;
    productNameLoc: Locator;
    productDescLoc: Locator;
    publishBthLoc: Locator;

    constructor(page: Page) {
        this.page = page;
        this.productNameLoc = this.page.locator('//div[@id="titlewrap"]');
        this.productDescLoc = this.page.locator('//div[@id="postdivrich"]');
        this.publishBthLoc = this.page.locator('//input[@id="publish"]');
    }
}