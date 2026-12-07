import { Page, expect } from '@playwright/test';
import { BaseComponent } from '../core/base.component';

/** Toast / snackbar / notification helper. */
export class ToastComponent extends BaseComponent {
  constructor(
    page: Page,
    rootSelector = '.toast, [role="alert"], .notification, .snackbar',
  ) {
    super(page, rootSelector);
  }

  async waitForMessage(text: string, timeout?: number): Promise<void> {
    await expect(this.root.filter({ hasText: text }).first()).toBeVisible({ timeout });
  }

  async getMessage(): Promise<string | null> {
    const first = this.root.first();
    if (!(await first.isVisible())) return null;
    return (await first.textContent())?.trim() ?? null;
  }

  async dismiss(closeSelector = '[aria-label="Close"], .close, .toast-close'): Promise<void> {
    const closeBtn = this.root.first().locator(closeSelector).first();
    if ((await closeBtn.count()) > 0) await closeBtn.click();
  }
}
