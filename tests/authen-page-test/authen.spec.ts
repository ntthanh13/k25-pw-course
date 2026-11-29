import { test, expect } from '@playwright/test';
import { testAuthen } from '../../src/fixture/home.fixture';
import * as data from '../../src/data/login.data';
import { LoginPage } from '../../src/pom/login.page';
import { LostPassPage } from '../../src/pom/lost-pass.page';
import { HomePage } from '../../src/pom/home.page';
import { AdminPage } from '../../src/pom/admin.page';

test.describe('Authentication Test Suite', async () => {
    test('AUTH_01: Verify UI trang authentication', async ({ page }) => {
        const loginPage = new LoginPage(page);
        let lostPassPage: LostPassPage;
        let devEcomPage: HomePage;
        // step 1
        await test.step('Đi tới trang đăng nhập', async () => {
            await loginPage.gotoLoginPage();
            // verify
            // Trang đăng nhập hiển thị thành công:
            // - 2 input username, password enabled
            // - Checkbox remember me enabled
            // - Button login enabled
            await expect(loginPage.usernameInputLoc).toBeVisible();
            await expect(loginPage.passwordInputLoc).toBeVisible();
            await expect(loginPage.rememberMeCheckboxLoc).toBeVisible();
            await expect(loginPage.loginBtnLoc).toBeVisible();
            // Các link hiển thị chính xác, khi click vào navigate tới các page tương ứng:
            // - Register: https://e-commerce-dev.hoctest.com/wp-login.php?action=register => không có link register trong page
            // - Lost your password: https://e-commerce-dev.hoctest.com/wp-login.php?action=lostpassword
            lostPassPage = await loginPage.clickLostPassword();
            const lostPassUrl = await lostPassPage.getPageUrl();
            expect(lostPassUrl).toContain(data.authen_01.lostPassUrl);

            // - Go to E-Commerce (DEV): https://e-commerce-dev.hoctest.com/
            await loginPage.gotoLoginPage();
            devEcomPage = await loginPage.clickGoToEcomDev();
            const devEcomUrl = await devEcomPage.getHomeUrl();
            expect(devEcomUrl).toContain(data.authen_01.ecomDevUrl);
        });

    });

    testAuthen('AUTH_02: Verify đăng nhập thành công với username và password đúng', async ({ loginPage }) => {
        let adminPage: AdminPage;
        // step 1
        await test.step('Điền thông tin username, password, click button login', async () => {
            adminPage = await loginPage.loginSuccess(data.authen_02.username, data.authen_02.password);
            // Verify
            // - Đăng nhập thành công, chuyển hướng tới https://e-commerce-dev.hoctest.com/wp-admin/
            const adminUrl = await adminPage.getPageUrl();
            expect(adminUrl).toContain(data.authen_02.loginSuccessUrl);
            // - Trang dashboard hiển thị; có 3 block: "At a Glance", "Activity", "WordPress Events and News" hiển thị
            await expect(adminPage.boxAtAGlanceLoc).toBeVisible();
            await expect(adminPage.boxActivityLoc).toBeVisible();
            await expect(adminPage.boxNewsLoc).toBeVisible();
        });
    });

    testAuthen('AUTH_03: Verify đăng nhập không thành công', async ({ loginPage }) => {
        // step 1
        await test.step('Điền thông tin username không tồn tại, click button login', async () => {
            const loginFail = await loginPage.loginFail(data.authen_03.wrongUsername, data.authen_03.radomPass);
            // Verify            
            // Đăng nhập không thành công, vẫn ở trang login.
            const loginUrl = await loginPage.getPageUrl();
            expect(loginUrl).toContain(data.authen_03.loginFailUrl);
            // Hiển thị message lỗi
            const wrongUsernameMess = `Error: The username ${data.authen_03.wrongUsername} is not registered on this site. If you are unsure of your username, try your email address instead.`;
            expect(loginFail).toBe(wrongUsernameMess);
        });
        // step 2
        await test.step('Điền thông tin username admin, password random, click button login', async () => {
            // Khai báo page
            let lostPassPage: LostPassPage;
            // Mở lại login page để clear step trước
            await loginPage.gotoLoginPage();
            // Login fail
            const loginFail = await loginPage.loginFail(data.authen_03.correctUsername, data.authen_03.radomPass);
            // Verify            
            // Đăng nhập không thành công, vẫn ở trang login.
            const loginUrl = await loginPage.getPageUrl();
            expect(loginUrl).toContain(data.authen_03.loginFailUrl);
            // Hiển thị message lỗi
            const wrongPassMess = `Error: The password you entered for the username ${data.authen_03.correctUsername} is incorrect. Lost your password?`;
            expect(loginFail).toBe(wrongPassMess);
            // Click "Lost your password?" chuyển hướng đến trang lost password
            lostPassPage = await loginPage.clickLostPassInMessage();
            const lostPassUrl = await lostPassPage.getPageUrl();
            expect(lostPassUrl).toContain(data.authen_03.lostPassUrl);
        });
    })
});