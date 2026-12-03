import { test, expect } from '@playwright/test';
import { testAuthen } from '../../src/fixture/home.fixture';
import * as data from '../../src/data/login.data';
import { LoginPage } from '../../src/pom/login.page';
import { LostPassPage } from '../../src/pom/lost-pass.page';
import { HomePage } from '../../src/pom/home.page';
import { AdminPage } from '../../src/pom/admin.page';
import { getEnv } from '../../src/utils/env';

test.describe('Authentication Test Suite', async () => {
    test('AUTH_01: Verify UI trang authentication', async ({ page }) => {
        const caseData = data.authen1;
        const loginPage = new LoginPage(page);
        let lostPassPage: LostPassPage;
        let devEcomPage: HomePage;

        // step 1
        await test.step('Đi tới trang đăng nhập', async () => {
            // Action
            await loginPage.gotoLoginPage();

            // Verify
            // Trang đăng nhập hiển thị thành công:
            // - 2 input username, password enabled
            // - Checkbox remember me enabled
            // - Button login enabled
            await expect(loginPage.usernameInputLoc).toBeVisible();
            await expect(loginPage.passwordInputLoc).toBeVisible();
            await expect(loginPage.rememberMeCheckboxLoc).toBeVisible();
            await expect(loginPage.loginBtnLoc).toBeEnabled();
            
            // Các link hiển thị chính xác, khi click vào navigate tới các page tương ứng:
            // - Register: https://e-commerce-dev.hoctest.com/wp-login.php?action=register => không có link register trong page
            // - Lost your password: https://e-commerce-dev.hoctest.com/wp-login.php?action=lostpassword
            lostPassPage = await loginPage.clickLostPassword();
            const lostPassUrl = await lostPassPage.getPageUrl();
            expect(lostPassUrl).toContain(caseData.lostPassUrl);

            // - Go to E-Commerce (DEV): https://e-commerce-dev.hoctest.com/
            await loginPage.gotoLoginPage();
            devEcomPage = await loginPage.clickGoToEcomDev();
            const devEcomUrl = await devEcomPage.getHomeUrl();
            expect(devEcomUrl).toContain(caseData.ecomDevUrl);
        });

    });

    testAuthen('AUTH_02: Verify đăng nhập thành công với username và password đúng', async ({ loginPage }) => {
        const caseData = data.authen2;
        let adminPage: AdminPage;
        const username = getEnv('TEST_USERNAME');
        const password = getEnv('TEST_PASSWORD');

        // step 1
        await test.step('Điền thông tin username, password, click button login', async () => {
            // Action
            adminPage = await loginPage.loginSuccess(username, password);

            // Verify
            // - Đăng nhập thành công, chuyển hướng tới https://e-commerce-dev.hoctest.com/wp-admin/
            const adminUrl = await adminPage.getPageUrl();
            expect(adminUrl).toContain(caseData.loginSuccessUrl);
            
            // - Trang dashboard hiển thị; có 3 block: "At a Glance", "Activity", "WordPress Events and News" hiển thị
            await expect(adminPage.boxAtAGlanceLoc).toBeVisible();
            await expect(adminPage.boxActivityLoc).toBeVisible();
            await expect(adminPage.boxNewsLoc).toBeVisible();
        });
    });

    testAuthen('AUTH_03: Verify đăng nhập không thành công', async ({ loginPage }) => {
        // Khai báo
        const caseData = data.authen3;
        let lostPassPage: LostPassPage;
        const correctUser = getEnv('TEST_ADMIN_USER')

        // step 1
        await test.step('Điền thông tin username không tồn tại, click button login', async () => {
            // Action
            const loginFail = await loginPage.loginFail(caseData.wrongUsername, caseData.radomPass);

            // Verify            
            // Đăng nhập không thành công, vẫn ở trang login.
            const loginUrl = await loginPage.getPageUrl();
            expect(loginUrl).toContain(caseData.loginFailUrl);

            // Hiển thị message lỗi
            const wrongUsernameMess = `Error: The username ${caseData.wrongUsername} is not registered on this site. If you are unsure of your username, try your email address instead.`;
            expect(loginFail).toBe(wrongUsernameMess);
        });

        // step 2
        await test.step('Điền thông tin username admin, password random, click button login', async () => {
            // Setup: Mở lại login page để clear step trước
            await loginPage.gotoLoginPage();
            
            // Action Login fail
            const loginFail = await loginPage.loginFail(correctUser, caseData.radomPass);

            // Verify            
            // Đăng nhập không thành công, vẫn ở trang login.
            const loginUrl = await loginPage.getPageUrl();
            expect(loginUrl).toContain(caseData.loginFailUrl);

            // Hiển thị message lỗi
            const wrongPassMess = `Error: The password you entered for the username ${correctUser} is incorrect. Lost your password?`;
            expect(loginFail).toBe(wrongPassMess);
            
            // Click "Lost your password?" chuyển hướng đến trang lost password
            lostPassPage = await loginPage.clickLostPassInMessage();
            const lostPassUrl = await lostPassPage.getPageUrl();
            expect(lostPassUrl).toContain(caseData.lostPassUrl);
        });
    })
});