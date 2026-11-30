import { expect } from '@playwright/test';
import { test } from '../../src/fixture/home.fixture.ts'
import { home as homeData } from '../../src/data/home.data.ts';
import { ProductPage } from '../../src/pom/product.page.ts';
import { product } from '../../src/data/product.data.ts';

test.describe('Home page test suite', async () => {

    test('HOME_001: Home visible verification', async ({ homePage }) => {
        // test steps
        await test.step('Go to home page', async () => {
            // Action
            await homePage.goHome();

            // Verify test step
            // Header including expected text
            await expect(homePage.headerTitleLoc).toHaveText(homeData.titleText);

            // Search field including expected place holder text
            await expect(homePage.headerSearchFieldLoc).toHaveAttribute('placeholder', homeData.searchPlaceHolderText);

            // Menu tab list text
            await expect(homePage.menuHomeLoc).toHaveText(homeData.menuHomeText);
            await expect(homePage.menuShopLoc).toHaveText(homeData.menuShopText);
            await expect(homePage.menuBlogLoc).toHaveText(homeData.menuBlogText);
        })
    });


    test('HOME_002: Search function verification', async ({ homePage }) => {
        // test steps
        await test.step('Search with keyword', async () => {
            // Action
            await homePage.inputSearch(homeData.searchInput);
            await homePage.clickSearchButton();

            // Verify test step
            // Verify search result text content
            await expect(homePage.searchResultCountLoc).toBeVisible();

            // Verify number item searched
            const searchCount = await homePage.getSearchCountNumber();
            await expect(homePage.searchResultItemListLoc).toHaveCount(searchCount);

            // Verify all searched item including searched text
            // Lowercase search key for compare without exact lower/upper
            const lowerCaseSearchKey = homeData.searchInput.toLowerCase();
            // Get search items text, then compare to search key
            const searchedItemName = await homePage.getSearchItemText()
            for (let i = 0; i < searchCount; i++) {
                const lowerCaseItemName = searchedItemName[i].toLowerCase();
                expect(lowerCaseItemName).toContain(lowerCaseSearchKey);
            };
        });
    });

    test('PRODUCT_001: Verify product page displaying correct product information', async ({ homePage }) => {
        // Khai báo
        let productPage: ProductPage;

        // Step 1
        await test.step('Go to product page', async () => {
            // Action
            productPage = await homePage.goToProduct1();

            // Verify test steps
            await expect(productPage.productNameLoc).toHaveText(product.name);
            await expect(productPage.originPriceLoc).toContainText(product.originPrice)
            await expect(productPage.salePriceLoc).toContainText(product.salePrice);
            await expect(productPage.productDescriptionLoc).toHaveText(product.description);
            await expect(productPage.btnAddToCartLoc).toBeVisible();
        });

        // Step 2
        await test.step('Click to review tab', async () => {
            // Action
            await productPage.tabReviewLoc.click();

            // Verify test step
            await expect(productPage.reviewFormLoc).toContainText(product.noReview);
        });
    });

    test('PRODUCT_002: Verify product review fuction', async ({ homePage, browser }) => {
        // Khai báo
        let productPage: ProductPage;
        let prodPage2: ProductPage;

        // Step 1
        await test.step('Go to product and view review tab', async () => {
            // Action
            productPage = await homePage.goToProduct1();
            await productPage.tabReviewLoc.click();

            // Verify test step
            await expect(productPage.reviewFormLoc).toContainText(product.noReview);
            await expect(productPage.yourRatingLoc).toBeVisible();
            await expect(productPage.yourReview).toBeVisible();
            await expect(productPage.yourNameLoc).toBeVisible();
            await expect(productPage.yourEmailLoc).toBeVisible();
            await expect(productPage.saveInforCheckboxLoc).toBeVisible();
        });

        // Step 2
        await test.step('Write and submit review product', async () => {
            // Action
            await productPage.selectRating(product.yourRating);
            await productPage.enterReview(product.yourReview);
            await productPage.enterUserInfor(product.yourName, product.yourEmail);
            await productPage.checkSaveInfor(true);
            await productPage.submitReview();

            // Verify test step
            await expect(productPage.commentTextLoc).toContainText(product.waitingApprove);
        });

        // Step 3
        await test.step('Refresh page to verify review', async () => {
            // Action
            await productPage.refreshPage();
            
            // Verify test step
            await expect(productPage.commentTextLoc).toContainText(product.waitingApprove);
        });

        // Step 4
        await test.step('Go to product page with new tab, verify review not posted', async () => {
            // Action
            const newContext = await browser.newContext();
            const newPage = await newContext.newPage();
            await newPage.goto(product.prodURL);
            prodPage2 = new ProductPage(newPage);
            await prodPage2.tabReviewLoc.click();

            // Verify test step
            await expect(prodPage2.reviewFormLoc).toContainText(product.noReview);

            // Teardown
            await newPage.close();
        });
    });
});