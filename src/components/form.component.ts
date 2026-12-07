import { Page } from '@playwright/test';
import { BaseComponent } from '../core/base.component';

/** Generic HTML form helper. */
export class FormComponent extends BaseComponent {
  constructor(page: Page, rootSelector = 'form') {
    super(page, rootSelector);
  }

  async fillField(selector: string, value: string): Promise<void> {
    await this.within(selector).fill(value);
  }

  async selectField(selector: string, value: string): Promise<void> {
    await this.within(selector).selectOption(value);
  }

  async checkField(selector: string): Promise<void> {
    await this.within(selector).check();
  }

  async uncheckField(selector: string): Promise<void> {
    await this.within(selector).uncheck();
  }

  async submit(submitSelector = 'button[type="submit"], input[type="submit"]'): Promise<void> {
    await this.within(submitSelector).first().click();
  }

  async reset(resetSelector = 'button[type="reset"], input[type="reset"]'): Promise<void> {
    await this.within(resetSelector).first().click();
  }

  /** Get the inline validation message for a single field. */
  async getValidationError(fieldSelector: string): Promise<string | null> {
    const field = this.within(fieldSelector);
    // Try common patterns: aria-describedby, sibling .error, native validationMessage.
    const describedById = await field.getAttribute('aria-describedby');
    if (describedById) {
      const errEl = this.page.locator(`#${describedById}`);
      if (await errEl.count()) return (await errEl.textContent())?.trim() ?? null;
    }
    const native = await field.evaluate((el: HTMLInputElement) => el.validationMessage).catch(() => '');
    if (native) return native;
    return null;
  }

  /** Collect all error messages found inside the form keyed by field name. */
  async getValidationErrors(): Promise<Record<string, string>> {
    const errors: Record<string, string> = {};
    const errorElements = this.within('.error, .field-error, [role="alert"], .invalid-feedback');
    const count = await errorElements.count();
    for (let i = 0; i < count; i++) {
      const el = errorElements.nth(i);
      const text = (await el.textContent())?.trim();
      if (!text) continue;
      const key = (await el.getAttribute('data-field')) ?? `error_${i}`;
      errors[key] = text;
    }
    return errors;
  }

  async isSubmitEnabled(submitSelector = 'button[type="submit"]'): Promise<boolean> {
    return this.within(submitSelector).first().isEnabled();
  }
}
