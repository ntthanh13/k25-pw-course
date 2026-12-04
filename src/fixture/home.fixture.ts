import { test as base } from '@playwright/test';
import { HomePage } from '../pom/home.page';
import { LoginPage } from '../pom/login.page';
import { AdminPage } from '../pom/admin.page';
import { getEnv } from '../utils/env';

type MyFixture = {
    homePage: HomePage;
    loginPage: LoginPage;
}

// Su dung cho admin
type AdminAccout = {
    username: string;
    password: string;
}
type AdminFixture = {
    adminPage: AdminPage;
    adminAccount: AdminAccout;
}

export const test = base.extend<MyFixture>({
    homePage: async ({ page }, use) => {
        // setup
        const homePage = new HomePage(page);
        await homePage.goHome();

        // use for run test
        await use(homePage);

        // teardown
        // teardown action here
    }
});

export const testAuthen = base.extend<MyFixture>({
    loginPage: async ({ page }, use) => {
        // setup
        const loginPage = new LoginPage(page);
        await loginPage.gotoLoginPage();

        // use for run test
        await use(loginPage);

        // teardown
    }
});

export const testAdmin = base.extend<AdminFixture>({
    // option fixture co gia tri mac dinh 
    adminAccount: [
        {
            username: getEnv('TEST_USERNAME'),
            password: getEnv('TEST_PASSWORD')
        },
        { option: true },
    ],

    adminPage: async ({ page, adminAccount }, use) => {
        // setup
        const loginPage = new LoginPage(page);
        await loginPage.gotoLoginPage();
        await loginPage.loginSuccess(adminAccount.username, adminAccount.password);
        const adminPage = new AdminPage(page);

        // use for run test
        await use(adminPage);

        // teardown
        // await adminPage.logout();
    }
});