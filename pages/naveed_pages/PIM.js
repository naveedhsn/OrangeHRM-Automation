import BasePage from './BasePage.js';
import Assertions from '../../helpers/naveed_assertion.js';

import path from 'node:path';

export default class PIM extends BasePage {
    constructor(page) {
        super(page);

        // Navigation
        this.pimLeftMenu = page.getByRole('link', { name: 'PIM' });
        this.addBtn = page.getByRole('button', { name: 'Add' });

        this.firstName = page.getByPlaceholder('First Name');
        this.middleName = page.getByPlaceholder('Middle Name');
        this.lastName = page.getByPlaceholder('Last Name');
        
        // File Upload
        this.photoInput = page.locator('input[type="file"]');
        
        // Toggle & Login Details
        this.createLoginDetailsBtn = page.locator('.oxd-switch-input');
        
        // Username
        this.userNameField = page.locator('//label[text()="Username"]/../following-sibling::div/input');
        
        // Password
        this.passwordField = page.locator('//label[text()="Password"]/../following-sibling::div/input');
        
        // Confirm Password
        this.confirmPasswordField = page.locator('//label[text()="Confirm Password"]/../following-sibling::div/input');

        this.saveBtn = page.getByRole('button', { name: 'Save' });
        this.successToast = page.locator('.oxd-toast-content');
        this.duplicateIdErrorEMP_ID = page.locator('.oxd-input-field-error-message');
        this.duplicateUsername = page.locator('oxd-input oxd-input--active oxd-input--error');
        this.employeeIDInput = page.locator('//label[text()="Employee Id"]/../following-sibling::div/input');
    }

    async goToPIM() {
        await this.safeClick(this.pimLeftMenu, 'PIM Side Menu');
    }

    async openAddEmployee() {
        await this.safeClick(this.addBtn, 'Add Employee Button');
        await this.firstName.waitFor({ state: 'visible', timeout: 20000 });
    }

    async FillUpEmployeeInfo(first, middle, last, imagePath) {
        await this.safeFill(this.firstName, first, 'First Name');
        await this.safeFill(this.middleName, middle, 'Middle Name');
        await this.safeFill(this.lastName, last, 'Last Name');
        
        if (imagePath) {
            this.logger.step('Uploading profile picture...');
            const absolutePath = path.resolve(process.cwd(), imagePath);
            await this.photoInput.setInputFiles(absolutePath);
        }
    }

    async getEmployeeID() {
        await this.employeeIDInput.waitFor({ state: 'visible' });
        const id = await this.employeeIDInput.inputValue();
        this.logger.info(`Captured Employee ID: ${id}`);
        return id;
    }

    async createLoginDetails(username, password) {
        await this.safeClick(this.createLoginDetailsBtn, 'Create Login Details Toggle');

        await this.userNameField.waitFor({ state: 'visible', timeout: 10000 });

        await this.safeFill(this.userNameField, username, 'Username');
        await this.safeFill(this.passwordField, password, 'Password');
        await this.safeFill(this.confirmPasswordField, password, 'Confirm Password');
    }

    async clickSaveBtn(expectedsuccessMessage) {
        await this.safeClick(this.saveBtn, 'Save Button');

        const isDuplicateE_ID = await this.duplicateIdErrorEMP_ID.waitFor({ state: 'visible', timeout: 5000 }).then(() => true).catch(() => false);

        if (isDuplicateE_ID) {
            this.logger.warn('Validation errors detected Employee ID. Attempting to resolve...');
            this.logger.warn('Clearing Employee ID...');
            await this.employeeIDInput.click();
            await this.page.keyboard.press('Control+A');
            await this.page.keyboard.press('Backspace');

            this.logger.warn('Adding New Employee ID...');
            const timestamp = new Date().getTime().toString().slice(-5); 
            const usernewID = `USER_${timestamp}`;
            await this.safeFill(this.employeeIDInput, usernewID, 'New Employee ID')

            await this.safeClick(this.saveBtn, 'Save Button (Retry)');
        }

        // 2. Final Verification
        this.logger.info(`Verifying success message...`);
        const assertions = new Assertions(this.page);
        await assertions.verifySuccessMessage(expectedsuccessMessage);
        this.logger.pass(`Success message "${expectedsuccessMessage}" is verified`);

    }
}