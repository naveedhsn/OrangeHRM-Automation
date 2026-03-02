import { expect } from '@playwright/test';

export default class Assertions{
    constructor(page) {
        this.page = page;
        this.successToast = page.locator('.oxd-toast-content');
    }

    async verifySuccessMessage(successMessage){
        await expect(this.successToast).toBeVisible({ timeout: 20000 });
        await expect(this.successToast).toContainText(successMessage);
    }
}