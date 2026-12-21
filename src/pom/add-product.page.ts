import { Locator, Page } from "@playwright/test";
import { ProductPage } from "./product.page";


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
    productDesBoxLoc: Locator;
    productDesInputLoc: Locator;
    productTypeSelectorLoc: Locator;
    productVirtualCheckboxLoc: Locator;
    productDownloadableCheckboxLoc: Locator;
    originPriceLoc: Locator;
    salePriceLoc: Locator;
    viewProductLinkLoc: Locator;
    publishNotifyLoc: Locator;

    // Constructor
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
        this.productDesBoxLoc = this.page.locator('//div[@id="wp-content-editor-container"]');
        this.productDesInputLoc = this.page.frameLocator('//iframe[@id="content_ifr"]').locator('//body[@id="tinymce"]');
        this.productTypeSelectorLoc = this.page.locator('//select[@id="product-type"]');
        this.productVirtualCheckboxLoc = this.page.locator('//input[@id="_virtual"]');
        this.productDownloadableCheckboxLoc = this.page.locator('//input[@id="_downloadable"]');
        this.originPriceLoc = this.page.locator('//input[@id="_regular_price"]');
        this.salePriceLoc = this.page.locator('//input[@id="_sale_price"]');
        this.viewProductLinkLoc = this.page.locator('//div[@id="message"]//a[contains(text(),"View Product")]');
        this.publishNotifyLoc = this.page.locator('//div[@id="message"][contains(@class, "notice-success")]');
    }

    // Method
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
    async fillProductInfor(name: string, description: string, originPrice: string, salePrice: string, virtual: boolean) {
        await this.productNameLoc.fill(name);
        await this.productDesInputLoc.fill(description);
        await this.originPriceLoc.fill(originPrice);
        await this.salePriceLoc.fill(salePrice);
        if (virtual) {
            await this.productVirtualCheckboxLoc.check();
        }
    }
    async clickPublish() {
        await this.publishBthLoc.click();
    }
    async clickViewProduct() {
        await this.viewProductLinkLoc.click();
        return new ProductPage(this.page);
    }
    async expandAllBox() {
        const closedBox = this.page.locator('//div[contains(@class,"postbox") and contains(@class,"closed")]');
        let closedBoxCount = await closedBox.count();
        // Nếu trong page có các box content bị đóng => mở tất cả
        if (closedBoxCount > 0) {
            while (closedBoxCount > 0) {
                // Mở box đóng đầu tiên
                await closedBox.first().locator('//button[@class="handlediv wp-tooltip__toggle"]').click();
                // Đặt lại closedBoxCount sau khi mở 1 box
                closedBoxCount = await closedBox.count();
            }
        }
    }
}