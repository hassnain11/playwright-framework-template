import { Page } from '@playwright/test';
import { BaseComponent } from '../core/base.component';

/**
 * Dropdown / combobox helper for custom (non-`<select>`) widgets.
 * For native `<select>` use `BaseActions.selectOption` instead.
 */
export class DropdownComponent extends BaseComponent {
  constructor(page: Page, rootSelector: string) {
    super(page, rootSelector);
  }

  async open(triggerSelector?: string): Promise<void> {
    const trigger = triggerSelector ? this.within(triggerSelector) : this.root;
    await trigger.first().click();
  }

  async selectOption(optionText: string): Promise<void> {
    const option = this.page.locator(`[role="option"], li, .dropdown-item`).filter({ hasText: optionText }).first();
    await option.click();
  }

  async searchAndSelect(searchSelector: string, text: string): Promise<void> {
    await this.within(searchSelector).fill(text);
    await this.page.waitForTimeout(150);
    await this.selectOption(text);
  }

  async getSelectedValue(): Promise<string | null> {
    const selected = this.within('[aria-selected="true"], .selected, .dropdown-selected').first();
    if (!(await selected.count())) return null;
    return (await selected.textContent())?.trim() ?? null;
  }

  async getOptions(): Promise<string[]> {
    const options = this.page.locator('[role="option"], .dropdown-item');
    return (await options.allInnerTexts()).map((t) => t.trim());
  }

  async isOpen(): Promise<boolean> {
    const expanded = await this.root.getAttribute('aria-expanded');
    return expanded === 'true' || (await this.isVisible());
  }
}
