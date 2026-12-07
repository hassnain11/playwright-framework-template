import { Page, Locator } from '@playwright/test';

/**
 * Base class for reusable UI components (table, modal, toast, form, …).
 * The root selector is supplied at construction so one component class
 * works against any app's markup.
 */
export class BaseComponent {
  constructor(
    protected readonly page: Page,
    protected readonly rootSelector: string,
  ) {}

  get root(): Locator {
    return this.page.locator(this.rootSelector);
  }

  async isVisible(): Promise<boolean> {
    return this.root.isVisible();
  }

  async waitForVisible(timeout?: number): Promise<void> {
    await this.root.waitFor({ state: 'visible', timeout });
  }

  async waitForHidden(timeout?: number): Promise<void> {
    await this.root.waitFor({ state: 'hidden', timeout });
  }

  /** Scope a locator inside this component's root. */
  protected within(selector: string): Locator {
    return this.root.locator(selector);
  }
}
