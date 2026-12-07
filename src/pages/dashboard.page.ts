import { BasePage } from '../core/base.page';
import { DashboardLocators } from '../locators';

/** Page object for the post-login dashboard screen. */
export class DashboardPage extends BasePage {
  async isLoaded(): Promise<boolean> {
    try {
      await this.actions.waitForVisible(DashboardLocators.root, 10_000);
      return true;
    } catch {
      return false;
    }
  }

  async getWelcomeMessage(): Promise<string | null> {
    if (!(await this.actions.isVisible(DashboardLocators.welcomeMessage))) return null;
    return this.actions.getText(DashboardLocators.welcomeMessage);
  }

  async navigateToModule(moduleName: string): Promise<void> {
    await this.actions.click(DashboardLocators.moduleNavItem(moduleName));
    await this.waitForPageLoad();
  }

  async logout(): Promise<void> {
    await this.actions.click(DashboardLocators.userMenu);
    await this.actions.click(DashboardLocators.logoutButton);
  }
}
