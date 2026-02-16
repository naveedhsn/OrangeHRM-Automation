import { test as base } from '@playwright/test';
import LoginPage from '../../pages/naveed_pages/LoginPage.js';
import PIM from '../../pages/naveed_pages/PIM.js';
import personalDetails from '../../pages/naveed_pages/PersonalDetails.js';

export const test = base.extend({
    // Setup for LoginPage
    loginPage: async ({ page }, use) => {
        const loginPage = new LoginPage(page);        
        await use(loginPage);
    },

    // Setup for PIMPage
    pimPage: async ({ page }, use) => {
        const pimPage = new PIM(page);
        await use(pimPage);
    },

    // Setup for PersonalDetails 
    personalDetail: async ({ page }, use) => {
        const personalDetail = new personalDetails(page);
        await use(personalDetail);
    }
});

export { expect } from '@playwright/test';