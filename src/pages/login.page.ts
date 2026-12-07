import { BasePage } from '../core/base.page';
import { LoginLocators } from '../locators';

/** Page object for the application's login screen. */
export class LoginPage extends BasePage {
  async enterEmail(email: string): Promise<void> {
    await this.actions.fill(LoginLocators.emailInput, email);
  }

  async enterPassword(password: string): Promise<void> {
    await this.actions.fill(LoginLocators.passwordInput, password);
  }

  async clickLogin(): Promise<void> {
    await this.actions.click(LoginLocators.loginButton);
  }

  /** Full sign-in flow: fills both fields and submits. */
  async login(email: string, password: string): Promise<void> {
    await this.enterEmail(email);
    await this.enterPassword(password);
    await this.clickLogin();
  }

  async getErrorMessage(): Promise<string | null> {
    if (!(await this.isErrorVisible())) return null;
    return this.actions.getText(LoginLocators.errorMessage);
  }

  async isErrorVisible(): Promise<boolean> {
    return this.actions.isVisible(LoginLocators.errorMessage);
  }
}
