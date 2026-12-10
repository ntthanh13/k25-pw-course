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
    productDesInputLoc: Locator;
    productTypeSelectorLoc: Locator;
    productVirtualCheckboxLoc: Locator;
    productDownloadableCheckboxLoc: Locator;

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
        this.productDesInputLoc = this.page.locator('//div[@id="wp-content-editor-container"]').locator('//iframe[@id="content_ifr"]');
        this.productTypeSelectorLoc = this.page.locator('//select[@id="product-type"]');
        this.productVirtualCheckboxLoc = this.page.locator('//input[@id="_virtual"]');
        this.productDownloadableCheckboxLoc = this.page.locator('//input[@id="_downloadable"]');

    }

    // method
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
    getProductType() {
        return this.productTypeSelectorLoc.innerText();
    }
    getProductDataTab(tabId: String) {
        return this.page.locator(`//ul[contains(@class,"product_data_tabs")]//a[@href="#${tabId}"]`);
    }
    getProductDataPanel(tabId: String) {
        return this.page.locator(`//div[@id="${tabId}"]`);
    }
}