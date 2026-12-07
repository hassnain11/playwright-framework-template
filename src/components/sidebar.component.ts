import { Page } from '@playwright/test';
import { BaseComponent } from '../core/base.component';

/** Side navigation / app menu helper. */
export class SidebarComponent extends BaseComponent {
  constructor(page: Page, rootSelector = 'nav, .sidebar, aside') {
    super(page, rootSelector);
  }

  async clickMenuItem(selector: string): Promise<void> {
    await this.within(selector).first().click();
  }

  async isMenuItemVisible(selector: string): Promise<boolean> {
    return this.within(selector).first().isVisible();
  }

  async isMenuItemActive(selector: string): Promise<boolean> {
    const item = this.within(selector).first();
    const cls = (await item.getAttribute('class')) ?? '';
    const ariaCurrent = await item.getAttribute('aria-current');
    return /\b(active|current|selected)\b/.test(cls) || !!ariaCurrent;
  }

  async expandMenu(selector: string): Promise<void> {
    const item = this.within(selector).first();
    const expanded = await item.getAttribute('aria-expanded');
    if (expanded !== 'true') await item.click();
  }

  async collapseMenu(selector: string): Promise<void> {
    const item = this.within(selector).first();
    const expanded = await item.getAttribute('aria-expanded');
    if (expanded === 'true') await item.click();
  }
}
