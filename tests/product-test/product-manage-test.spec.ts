import { testAdmin } from "../../src/fixture/home.fixture";
import { test, expect } from "@playwright/test";
import * as data from "../../src/data/product.data";
import { AddProductPage } from "../../src/pom/add-product.page";

test.describe('Product management test suite', async () => {
    testAdmin('PRODUCT_01: Verify UI trang tạo sản phẩm', async ({ adminPage }) => {
        // khai báo
        let addNewProductPage: AddProductPage;
        const dataTest = data.newProduct;

        // step 1
        await test.step('Tại trang product, click button "Add new product"', async () => {
            // Action
            await adminPage.openProductPage();
            await adminPage.addProductBtnLoc.waitFor({ state: "visible" });
            addNewProductPage = await adminPage.addNewProduct();

            // Verify
            // URL của add product
            expect(await addNewProductPage.getPageUrl()).toContain(dataTest.addProductUrl);
            // Giao diện hiển thị có đầy đủ 11 khối UI
            const uiBox = [
                addNewProductPage.productNameLoc,
                addNewProductPage.productDescBoxLoc,
                addNewProductPage.productDataBoxLoc,
                addNewProductPage.shortDescBoxLoc,
                addNewProductPage.publishBoxLoc,
                addNewProductPage.productImageBoxLoc,
                addNewProductPage.productGalleryBoxLoc,
                addNewProductPage.categoriesBoxLoc,
                addNewProductPage.tagsBoxLoc,
                addNewProductPage.brandsBoxLoc,
                addNewProductPage.botigaBoxLoc,
            ];
            for (const box of uiBox) {
                await expect.soft(box).toBeVisible();
            };
        });

        // step 2
        await test.step('Verify collapsible của các khối', async () => {
            // Khai báo
            // Lấy các box content cần verify collapse
            const collapseBox = [
                addNewProductPage.productDataBoxLoc,
                addNewProductPage.shortDescBoxLoc,
                addNewProductPage.publishBoxLoc,
                addNewProductPage.productImageBoxLoc,
                addNewProductPage.productGalleryBoxLoc,
                addNewProductPage.categoriesBoxLoc,
                addNewProductPage.tagsBoxLoc,
                addNewProductPage.brandsBoxLoc,
                addNewProductPage.botigaBoxLoc
            ];

            // Action
            // Click vào các khối
            for (const box of collapseBox) {
                await addNewProductPage.clickCollapseBtn(box);
                await addNewProductPage.page.waitForTimeout(1000);  // wait để các khối được đóng mới verify

                // Verify
                // Content được collapse lại (verify từng khối được click)
                const boxContent = addNewProductPage.getBoxContent(box);
                expect.soft(boxContent).toBeHidden();

                // Click để mở lại khối vừa đóng
                await addNewProductPage.clickCollapseBtn(box);
            }
        });

        // step 3
        await test.step('Verify visibility của các field quan trọng', async () => {
            // Khai báo
            const productType = data.producType;
            const productDataTab = data.productDataTab;
            // Action

            // Verify
            // Các field quan trọng visible và enable
            // Product name
            await expect(addNewProductPage.productNameLoc).toBeVisible();
            await expect(addNewProductPage.productNameLoc).toBeEnabled();

            // Product description
            await expect(addNewProductPage.productDesInputLoc).toBeVisible();
            await expect(addNewProductPage.productDesInputLoc).toBeEnabled();

            // Product data (dropdown) có đủ 4 options
            await expect(addNewProductPage.productTypeSelectorLoc).toBeVisible();
            await expect(addNewProductPage.productTypeSelectorLoc).toBeEnabled();
            const pageProductType = await addNewProductPage.getProductType();
            for (const type of productType) {
                expect(pageProductType).toContain(type);
            }

            // Product data có 2 checkbox "Virtual" và "Downloadable"
            await expect(addNewProductPage.productVirtualCheckboxLoc).toBeVisible();
            await expect(addNewProductPage.productVirtualCheckboxLoc).toBeEnabled();
            await expect(addNewProductPage.productDownloadableCheckboxLoc).toBeVisible();
            await expect(addNewProductPage.productDownloadableCheckboxLoc).toBeEnabled();

            // Product data có 6 tabs hiển thị với Simple product: "General", "Inventory", "Shipping", "Linked Products", "Attributes", "Advanced". Khi click vào các tab hiển thị chi tiết các fields của từng tab
            for (const tab of productDataTab) {
                const tabLoc = addNewProductPage.getProductDataTab(tab.tabId);
                await expect(tabLoc).toHaveText(tab.name);
                await tabLoc.click();

                const panel = addNewProductPage.getProductDataPanel(tab.tabId);
                await expect(panel).toBeVisible();
                for (const field of tab.fields) {
                    await expect(panel.locator(field)).toBeVisible();
                    await expect(panel.locator(field)).toBeEnabled();
                }
            }
        });
    });
});