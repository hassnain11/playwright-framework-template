import { Page } from '@playwright/test';

/**
 * Low-level Playwright wrapper exposing a thin, action-focused API
 * on top of CSS/XPath selector strings. All page objects use this
 * instead of calling `page.locator(...)` directly.
 */
export class BaseActions {
  constructor(private readonly page: Page) {}

  // ---------- clicks & keyboard ----------

  async click(selector: string): Promise<void> {
    await this.page.locator(selector).click();
  }

  async doubleClick(selector: string): Promise<void> {
    await this.page.locator(selector).dblclick();
  }

  async hover(selector: string): Promise<void> {
    await this.page.locator(selector).hover();
  }

  async pressKey(key: string): Promise<void> {
    await this.page.keyboard.press(key);
  }

  // ---------- input ----------

  async fill(selector: string, value: string): Promise<void> {
    await this.page.locator(selector).fill(value);
  }

  async clear(selector: string): Promise<void> {
    await this.page.locator(selector).fill('');
  }

  async type(selector: string, value: string, delayMs = 50): Promise<void> {
    await this.page.locator(selector).pressSequentially(value, { delay: delayMs });
  }

  // ---------- selects / checkboxes ----------

  async selectOption(selector: string, value: string): Promise<void> {
    await this.page.locator(selector).selectOption({ value });
  }

  async selectByText(selector: string, text: string): Promise<void> {
    await this.page.locator(selector).selectOption({ label: text });
  }

  async check(selector: string): Promise<void> {
    await this.page.locator(selector).check();
  }

  async uncheck(selector: string): Promise<void> {
    await this.page.locator(selector).uncheck();
  }

  // ---------- reads ----------

  async getText(selector: string): Promise<string | null> {
    return this.page.locator(selector).textContent();
  }

  async getInputValue(selector: string): Promise<string> {
    return this.page.locator(selector).inputValue();
  }

  async getAttribute(selector: string, attr: string): Promise<string | null> {
    return this.page.locator(selector).getAttribute(attr);
  }

  async getCount(selector: string): Promise<number> {
    return this.page.locator(selector).count();
  }

  // ---------- state ----------

  async isVisible(selector: string): Promise<boolean> {
    return this.page.locator(selector).isVisible();
  }

  async isEnabled(selector: string): Promise<boolean> {
    return this.page.locator(selector).isEnabled();
  }

  async isChecked(selector: string): Promise<boolean> {
    return this.page.locator(selector).isChecked();
  }

  // ---------- waits ----------

  async waitForVisible(selector: string, timeout?: number): Promise<void> {
    await this.page.locator(selector).waitFor({ state: 'visible', timeout });
  }

  async waitForHidden(selector: string, timeout?: number): Promise<void> {
    await this.page.locator(selector).waitFor({ state: 'hidden', timeout });
  }

  // ---------- misc ----------

  async uploadFile(selector: string, filePath: string | string[]): Promise<void> {
    await this.page.locator(selector).setInputFiles(filePath);
  }

  async scrollIntoView(selector: string): Promise<void> {
    await this.page.locator(selector).scrollIntoViewIfNeeded();
  }
}
