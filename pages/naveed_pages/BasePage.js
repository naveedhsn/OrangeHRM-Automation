import logger from '../../helpers/naveed_logger.js';

export default class BasePage {
    constructor(page) {
        this.page = page;
        this.logger = logger;
    }

    async waitForElement(locator, timeout = 15000) {
        try {
            this.logger.step(`Waiting for element visibility...`);
            await locator.waitFor({ state: 'visible', timeout });
            this.logger.pass(`Element is visible.`);
        } catch (error) {
            this.logger.fail(`Timeout: Element not found or not visible within ${timeout}ms.`);
            throw error;
        }
    }

    //Waits for the OrangeHRM loading spinner to disappear.
    async waitForSpinner() {
        const spinner = this.page.locator('.oxd-loading-spinner');
        try {
            await spinner.waitFor({ state: 'hidden', timeout: 5000 });
        } catch (e) {
        }
    }

    async safeClick(locator, elementName = 'Element') {
        await this.waitForSpinner(); 
        await this.waitForElement(locator);
        
        this.logger.step(`Clicking on ${elementName}`);
        try {
            await locator.click({ timeout: 10000 });
        } catch (error) {
            this.logger.warn(`Standard click failed, attempting force click on ${elementName}`);
            await locator.click({ force: true });
        }
    }

    async safeFill(locator, value, elementName = 'Input Field') {
        await this.waitForSpinner();
        await this.waitForElement(locator);
        
        this.logger.step(`Filling ${elementName} with: ${value}`);
        await locator.fill(value);
    }
}