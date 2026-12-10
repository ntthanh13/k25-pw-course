import { testAdmin } from "../../src/fixture/home.fixture";
import { test, expect } from "@playwright/test";
import * as data from "../../src/data/product.data";
import { AddProductPage } from "../../src/pom/add-product.page";

test.describe('Product management test suite', async () => {
    testAdmin('PRODUCT_01: Verify UI trang tạo sản phẩm', async ({ adminPage }) => {
        // khai báo
        let addProductPage: AddProductPage;

        // step 1
        await test.step('Tại trang product, click button "Add new product"', async () => {
            // Khai báo
            const dataTest = data.newProduct;

            // Action
            await adminPage.openProductPage();
            await adminPage.addProductBtnLoc.waitFor({ state: "visible" });
            addProductPage = await adminPage.addNewProduct();

            // Verify
            // URL của add product
            expect(await addProductPage.getPageUrl()).toContain(dataTest.addProductUrl);
            // Giao diện hiển thị có đầy đủ 11 khối UI
            const uiBox = [
                addProductPage.productNameLoc,
                addProductPage.productDescBoxLoc,
                addProductPage.productDataBoxLoc,
                addProductPage.shortDescBoxLoc,
                addProductPage.publishBoxLoc,
                addProductPage.productImageBoxLoc,
                addProductPage.productGalleryBoxLoc,
                addProductPage.categoriesBoxLoc,
                addProductPage.tagsBoxLoc,
                addProductPage.brandsBoxLoc,
                addProductPage.botigaBoxLoc,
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
                addProductPage.productDataBoxLoc,
                addProductPage.shortDescBoxLoc,
                addProductPage.publishBoxLoc,
                addProductPage.productImageBoxLoc,
                addProductPage.productGalleryBoxLoc,
                addProductPage.categoriesBoxLoc,
                addProductPage.tagsBoxLoc,
                addProductPage.brandsBoxLoc,
                addProductPage.botigaBoxLoc
            ];

            // Action
            // Click vào các khối
            for (const box of collapseBox) {
                await addProductPage.clickCollapseBtn(box);
                await addProductPage.page.waitForTimeout(1000);  // wait để các khối được đóng mới verify

                // Verify
                // Content được collapse lại (verify từng khối được click)
                const boxContent = addProductPage.getBoxContent(box);
                expect.soft(boxContent).toBeHidden();

                // Click để mở lại khối vừa đóng
                await addProductPage.clickCollapseBtn(box);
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
            await expect(addProductPage.productNameLoc).toBeVisible();
            await expect(addProductPage.productNameLoc).toBeEnabled();

            // Product description
            await expect(addProductPage.productDesInputLoc).toBeVisible();
            await expect(addProductPage.productDesInputLoc).toBeEnabled();

            // Product data (dropdown) có đủ 4 options
            await expect(addProductPage.productTypeSelectorLoc).toBeVisible();
            await expect(addProductPage.productTypeSelectorLoc).toBeEnabled();
            const pageProductType = await addProductPage.getProductType();
            for (const type of productType) {
                expect(pageProductType).toContain(type);
            }

            // Product data có 2 checkbox "Virtual" và "Downloadable"
            await expect(addProductPage.productVirtualCheckboxLoc).toBeVisible();
            await expect(addProductPage.productVirtualCheckboxLoc).toBeEnabled();
            await expect(addProductPage.productDownloadableCheckboxLoc).toBeVisible();
            await expect(addProductPage.productDownloadableCheckboxLoc).toBeEnabled();

            // Product data có 6 tabs hiển thị với Simple product: "General", "Inventory", "Shipping", "Linked Products", "Attributes", "Advanced". Khi click vào các tab hiển thị chi tiết các fields của từng tab
            for (const tab of productDataTab) {
                const tabLoc = addProductPage.getProductDataTab(tab.tabId);
                await expect(tabLoc).toHaveText(tab.name);
                await tabLoc.click();

                const panel = addProductPage.getProductDataPanel(tab.tabId);
                await expect(panel).toBeVisible();
                for (const field of tab.fields) {
                    await expect(panel.locator(field)).toBeVisible();
                    await expect(panel.locator(field)).toBeEnabled();
                }
            }
        });
    });

    testAdmin('PRODUCT_02: Verify tạo và hiển thị thành công sản phẩm', async ({ adminPage, browser }) => {
        // Khai báo
        let addProductPage: AddProductPage;
        const newProduct = data.newProduct;
        const productType = data.producType;

        // Setup
        test.beforeAll(async () => {
            await adminPage.openProductPage();
            await adminPage.addProductBtnLoc.waitFor({ state: "visible" });
            addProductPage = await adminPage.addNewProduct();
        });
        // Teardown
        test.afterAll(async () => { });

        // Step 1
        await test.step("Tại trang product, click tạo product", async () => {
            // Khai báo

            // Action

            // Verify
        });

        // Step 2
        await test.step("Click vào link [View Product] ngay cạnh notification", async () => {
            // Khai báo

            // Action

            // Verify

        });

        // Step 3
        await test.step("Quay lại trang danh sách sản phẩm", async () => {
            // Khai báo

            // Action

            // Verify
        });
    });
});