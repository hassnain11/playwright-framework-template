import { Page, expect } from '@playwright/test';
import { BaseActions } from './base.actions';

/**
 * Base class every page object extends. Wraps common navigation,
 * wait and assertion helpers on top of a Playwright Page.
 */
export class BasePage {
  protected readonly page: Page;
  protected readonly actions: BaseActions;

  constructor(page: Page) {
    this.page = page;
    this.actions = new BaseActions(page);
  }

  /** Navigate to a path relative to the configured baseURL and wait for load. */
  async navigateTo(path: string): Promise<void> {
    await this.page.goto(path);
    await this.waitForPageLoad();
  }

  /** Wait for the page's network/DOM to settle. */
  async waitForPageLoad(): Promise<void> {
    try {
      await this.page.waitForLoadState('networkidle');
    } catch {
      await this.page.waitForLoadState('domcontentloaded');
    }
  }

  getCurrentURL(): string {
    return this.page.url();
  }

  async getTitle(): Promise<string> {
    return this.page.title();
  }

  async goBack(): Promise<void> {
    await this.page.goBack();
  }

  async goForward(): Promise<void> {
    await this.page.goForward();
  }

  async reload(): Promise<void> {
    await this.page.reload();
  }

  async waitForURL(urlPattern: string | RegExp, timeout?: number): Promise<void> {
    await this.page.waitForURL(urlPattern, { timeout });
  }

  async verifyVisible(selector: string): Promise<void> {
    await expect(this.page.locator(selector)).toBeVisible();
  }

  async verifyHidden(selector: string): Promise<void> {
    await expect(this.page.locator(selector)).toBeHidden();
  }

  async takeScreenshot(name?: string): Promise<Buffer> {
    return this.page.screenshot({
      path: name ? `test-results/screenshots/${name}.png` : undefined,
      fullPage: true,
    });
  }

  /** Expose the underlying page for tests that need low-level access. */
  getPage(): Page {
    return this.page;
  }
}
