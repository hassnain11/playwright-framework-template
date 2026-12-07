import { Page } from '@playwright/test';
import { BaseComponent } from '../core/base.component';

/** Generic dialog / modal helper. */
export class ModalComponent extends BaseComponent {
  constructor(page: Page, rootSelector = '[role="dialog"]') {
    super(page, rootSelector);
  }

  async isOpen(): Promise<boolean> {
    return this.isVisible();
  }

  async waitForOpen(timeout?: number): Promise<void> {
    await this.waitForVisible(timeout);
  }

  async waitForClose(timeout?: number): Promise<void> {
    await this.waitForHidden(timeout);
  }

  async getTitle(): Promise<string | null> {
    const title = this.within('[role="heading"], .modal-title, .dialog-title, h1, h2').first();
    if ((await title.count()) === 0) return null;
    return (await title.textContent())?.trim() ?? null;
  }

  async close(closeButtonSelector = '[aria-label="Close"], .modal-close, .close'): Promise<void> {
    await this.within(closeButtonSelector).first().click();
    await this.waitForClose();
  }

  async confirm(confirmButtonSelector = 'button[type="submit"], .btn-primary, .confirm'): Promise<void> {
    await this.within(confirmButtonSelector).first().click();
  }

  async cancel(cancelButtonSelector = '.btn-secondary, .cancel, [data-action="cancel"]'): Promise<void> {
    await this.within(cancelButtonSelector).first().click();
    await this.waitForClose();
  }
}
