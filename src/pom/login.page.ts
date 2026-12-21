import { Locator, Page } from "@playwright/test";
import { LostPassPage } from "./lost-pass.page";
import { HomePage } from "./home.page";
import { AdminPage } from "./admin.page";

export class LoginPage {
    page: Page
    loginUrl: string;
    usernameInputLoc: Locator;
    passwordInputLoc: Locator;
    visiblePassLoc: Locator;
    loginBtnLoc: Locator;
    rememberMeCheckboxLoc: Locator;
    lostPassLoc: Locator;
    ecomDevLoc: Locator;
    loginErrorLoc: Locator;
    lostPassInMessLoc: Locator;

    // Constructor
    constructor(page: Page) {
        this.page = page;
        this.loginUrl = "https://e-commerce-dev.hoctest.com/wp-admin";
        this.usernameInputLoc = page.locator('//input[@id="user_login"]');
        this.passwordInputLoc = page.locator('//input[@id="user_pass"]');
        this.visiblePassLoc = page.locator('//span[@class="dashicons dashicons-visibility"]');
        this.rememberMeCheckboxLoc = page.locator('//input[@id="rememberme"]');
        this.loginBtnLoc = page.locator('//input[@id="wp-submit"]');
        this.lostPassLoc = page.locator('//a[@class="wp-login-lost-password"]');
        this.ecomDevLoc = page.locator('//a[@href="https://e-commerce-dev.hoctest.com/"]');
        this.loginErrorLoc = page.locator('//div[@class="notice notice-error"]');
        this.lostPassInMessLoc = page.locator('//div[@class="notice notice-error"]').getByRole("link", { name: "Lost your password?" });
    }

    // Method
    async gotoLoginPage() {
        await this.page.goto(this.loginUrl);
    }
    async clickLostPassword() {
        await this.lostPassLoc.click();
        return new LostPassPage(this.page);
    }
    async clickGoToEcomDev() {
        await this.ecomDevLoc.click();
        return new HomePage(this.page);
    }
    async loginSuccess(username: string, password: string) {
        await this.usernameInputLoc.fill(username);
        await this.passwordInputLoc.fill(password);
        await this.loginBtnLoc.click();
        return new AdminPage(this.page);
    }
    async loginFail(username: string, password: string) {
        await this.usernameInputLoc.fill(username);
        await this.passwordInputLoc.fill(password);
        await this.loginBtnLoc.click();
        await this.loginErrorLoc.waitFor({ state: "visible" });
        return await this.loginErrorLoc.innerText();
    }
    async clickLostPassInMessage() {
        await this.lostPassInMessLoc.waitFor({ state: "visible" });
        await this.lostPassInMessLoc.click();
        return new LostPassPage(this.page);
    }
    async getPageUrl() {
        return this.page.url();
    }
}