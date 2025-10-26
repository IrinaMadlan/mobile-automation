import { BasePageMadlan } from './base-page-madlan';
import { expect, type Locator, type Page } from '@playwright/test';
import { createUrl } from '../../utils/helpers/general';

export class HomePage extends BasePageMadlan {
    readonly page: Page;
    readonly signupIcon: Locator;
    readonly emailInput: Locator;
    readonly emailSubmitButton: Locator;
    readonly passwordInput: Locator;
    readonly passwordSubmitButton: Locator;
    readonly userMenuIcon: Locator;
    readonly mobileUserMenu: Locator;
    
    constructor(page: Page) {
        super();
        this.page = page;
        this.signupIcon = page.locator('.mobile-header-wrapper > svg');
        this.emailInput = page.getByTestId('signin-email-field');
        this.emailSubmitButton = page.getByTestId('authentication-submit-button');
        this.passwordInput = page.getByTestId('set-password-field');
        this.passwordSubmitButton = page.getByTestId('password-submit');
        this.userMenuIcon = page.getByTestId('user-menu');
        this.mobileUserMenu = page.getByTestId('mobile-user-menu-wrapper');
    }

    async goto() {
        await this.page.goto(createUrl('/'));
    }

    async openSignupPopup() {
        await expect(this.signupIcon).toBeVisible();
        await this.signupIcon.click();
    }

    async enterAndSubmitEmail(email: string) {
        await this.emailInput.fill(email);
        await this.emailSubmitButton.click();
    }

    async enterAndSubmitPassword(password: string) {
        await this.passwordInput.fill(password);
        await this.passwordSubmitButton.click();
    }

    async openUserProfile() {
        await this.userMenuIcon.click();
        await expect(this.mobileUserMenu).toBeVisible();
    }
}