import BasePage from './BasePage.js';
import { expect } from '@playwright/test';
import Assertions from '../../helpers/naveed_assertion.js';


export default class PersonalDetails extends BasePage {
    constructor(page) {
        super(page);
        
        // Header verification
        this.header = page.locator('//*[contains(@class, "orangehrm-main-title") and text()="Personal Details"]');
        
        // Inputs
        this.licenseNumberInput = page.locator('//label[contains(text(), "License Number")]/../following-sibling::div//input');
        this.licenseExpiryInput = page.locator('//label[text()="License Expiry Date"]/../following-sibling::div//input');
        this.dobInput = page.locator('//label[text()="Date of Birth"]/../following-sibling::div//input');
        
        // Dropdown for nationality and marital status
        this.nationalityDropdown = page.locator('//label[text()="Nationality"]/../following-sibling::div//div[contains(@class,"oxd-select-text")]').first();
        this.maritalStatusDropdown = page.locator('//label[text()="Marital Status"]/../following-sibling::div//div[contains(@class,"oxd-select-text")]').first();
        
        // Gender Radio Buttons
        this.maleRadio = page.getByLabel('Male', { exact: true });
        this.femaleRadio = page.getByLabel('Female', { exact: true });
        
        this.saveBtn = page.locator('form').filter({ hasText: 'Nationality' }).getByRole('button', { name: 'Save' });
        this.successToast = page.locator('.oxd-toast-content');
    }

    async verifyPageLoaded() {
        await this.waitForSpinner();
        await expect(this.header).toBeVisible({ timeout: 30000 });
        await expect(this.header).toContainText('Personal Details');
        this.logger.pass('Personal Details page is visible');
    }

    async selectCustomDropdown(trigger, optionText) {
        if (!optionText) return;
        this.logger.step(`Selecting "${optionText}" from dropdown`);
        
        // Wait for spinner to be gone before clicking dropdown
        await this.waitForSpinner();
        await trigger.click();
        
        // Select the option from the listbox
        await this.page.getByRole('option', { name: optionText }).click();
    }

    async fillPersonalDetails(data, updateSuccessText) {
        if (data.licenseNumber) {
            await this.licenseNumberInput.click();
            await this.safeFill(this.licenseNumberInput, data.licenseNumber, 'License Number');
        }
        if (data.licenseExpiry) {
            await this.licenseExpiryInput.click();
            await this.safeFill(this.licenseExpiryInput, data.licenseExpiry, 'License Expiry');
        }
        if (data.dob) await this.safeFill(this.dobInput, data.dob, 'DOB');

        await this.selectCustomDropdown(this.nationalityDropdown, data.nationality);
        await this.selectCustomDropdown(this.maritalStatusDropdown, data.maritalStatus);

        if (data.gender) {
            const genderLocator = data.gender.toLowerCase() === 'male' ? this.maleRadio : this.femaleRadio;
            await this.safeClick(genderLocator, `Gender: ${data.gender}`);
        }

        await this.safeClick(this.saveBtn, 'Save Personal Details');
        const assertions = new Assertions(this.page);
        await assertions.verifySuccessMessage(updateSuccessText);
        this.logger.pass('Personal details updated successfully');
    }
}