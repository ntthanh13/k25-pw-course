import { testAdmin } from "../../src/fixture/home.fixture";
import { test, expect } from "@playwright/test";

test.describe('Product management test suite', async () => {
    testAdmin('PRODUCT_01: Verify UI trang tạo sản phẩm', async () => {
        // step 1
        test.step('Tại trang product, click button "Add new product"', async() => {

        });

        // step 2
        test.step('Verify collapsible của các khối', async() => {

        });        
        
        // step 3
        test.step('Verify visibility của các field quan trọng', async() => {

        });
    });
});