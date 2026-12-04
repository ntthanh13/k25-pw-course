import { Locator, Page } from "@playwright/test";


export class AddProductPage {
    page: Page;
    productNameLoc: Locator;
    productDescBoxLoc: Locator;
    productDataBoxLoc: Locator;
    shortDescBoxLoc: Locator;
    publishBoxLoc: Locator;
    productImageBoxLoc: Locator;
    productGalleryBoxLoc: Locator;
    categoriesBoxLoc: Locator;
    tagsBoxLoc: Locator;
    brandsBoxLoc: Locator;
    botigaBoxLoc: Locator;
    publishBthLoc: Locator;

    constructor(page: Page) {
        this.page = page;
        this.productNameLoc = this.page.locator('//div[@id="titlewrap"]').getByLabel("Product name");
        this.productDescBoxLoc = this.page.locator('//div[@id="postdivrich"]');
        this.productDataBoxLoc = this.page.locator('//div[@id="woocommerce-product-data"]');
        this.shortDescBoxLoc = this.page.locator('//div[@id="postexcerpt"]');
        this.publishBoxLoc = this.page.locator('//div[@id="submitdiv"]');
        this.productImageBoxLoc = this.page.locator('//div[@id="postimagediv"]');
        this.productGalleryBoxLoc = this.page.locator('//div[@id="woocommerce-product-images"]');
        this.categoriesBoxLoc = this.page.locator('//div[@id="product_catdiv"]');
        this.tagsBoxLoc = this.page.locator('//div[@id="tagsdiv-product_tag"]');
        this.brandsBoxLoc = this.page.locator('//div[@id="product_branddiv"]');
        this.botigaBoxLoc = this.page.locator('//div[@id="botiga_metabox"]');
        this.publishBthLoc = this.page.locator('//input[@id="publish"]');
    }

    async getPageUrl() {
        return this.page.url();
    }
    async clickCollapseBtn(box: Locator) {
        const collapseBtn = box.locator('//button[@class="handlediv wp-tooltip__toggle"]');
        await collapseBtn.click();
    }
    getBoxContent(box: Locator) {
        return box.locator('//div[@class="inside"]');
    }
}