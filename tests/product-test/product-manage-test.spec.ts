import { testAdmin } from "../../src/fixture/home.fixture";
import { test, expect } from "@playwright/test";
import { AddProductPage } from "../../src/pom/add-product.page";

test.describe('Product management test suite', async () => {
    testAdmin('PRODUCT_01: Verify UI trang tạo sản phẩm', async ({ adminPage }) => {
        // khai báo
        let addNewProductPage : AddProductPage;
        
        // step 1
        await test.step('Tại trang product, click button "Add new product"', async () => {
            await adminPage.openProductPage();
            await adminPage.addProductBtnLoc.waitFor({ state: "visible" });
            addNewProductPage = await adminPage.addNewProduct();
        });

        // step 2
        await test.step('Verify collapsible của các khối', async () => {

        });

        // step 3
        await test.step('Verify visibility của các field quan trọng', async () => {

        });
    });
});