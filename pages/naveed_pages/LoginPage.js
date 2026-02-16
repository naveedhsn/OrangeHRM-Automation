import BasePage from './BasePage.js';

export default class LoginPage extends BasePage {
    constructor(page) {
        super(page);
        this.userNameInput = page.getByPlaceholder('Username');
        this.passwordInput = page.getByPlaceholder('Password');
        this.loginBtn = page.getByRole('button', { name: 'Login' });
        this.loginURL = 'https://opensource-demo.orangehrmlive.com/web/index.php/auth/login';
    }

    async navigateToLoginPage() {
        this.logger.step('Navigating to OrangeHRM Login Page');
        await this.page.goto(this.loginURL, { timeout: 60000, waitUntil: 'domcontentloaded' });
        await this.waitForElement(this.userNameInput); 
        this.logger.pass('Login page loaded successfully');
    }

    async doLogin(username, password) {
        await this.safeFill(this.userNameInput, username, 'Username');
        this.logger.info('Entering password...');
        await this.passwordInput.fill(password);
        await this.safeClick(this.loginBtn, 'Login Button');
        
        await this.page.waitForURL('**/dashboard/**', { timeout: 30000 });
        this.logger.pass('Successfully logged in and reached Dashboard');
    }
}