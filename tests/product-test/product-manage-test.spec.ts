import { testAdmin } from "../../src/fixture/home.fixture";
import { test, expect } from "@playwright/test";
import { newProduct } from "../../src/data/product.data";
import { AddProductPage } from "../../src/pom/add-product.page";

test.describe('Product management test suite', async () => {
    testAdmin('PRODUCT_01: Verify UI trang tạo sản phẩm', async ({ adminPage }) => {
        // khai báo
        let addNewProductPage: AddProductPage;
        const dataTest = newProduct;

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
            const blockUI = [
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
            for (const item of blockUI){
                await expect.soft(item).toBeVisible();
            }
        });

        // step 2
        await test.step('Verify collapsible của các khối', async () => {

        });

        // step 3
        await test.step('Verify visibility của các field quan trọng', async () => {

        });
    });
});