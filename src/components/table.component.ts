import { Page } from '@playwright/test';
import { BaseComponent } from '../core/base.component';

/**
 * Generic data table / grid helper. Assumes semantic markup
 * (`<table>` with `<thead>` and `<tbody>`) unless the root
 * selector is overridden.
 */
export class TableComponent extends BaseComponent {
  constructor(page: Page, rootSelector = 'table') {
    super(page, rootSelector);
  }

  private row(rowIndex: number) {
    return this.within('tbody tr').nth(rowIndex);
  }

  async getRowCount(): Promise<number> {
    return this.within('tbody tr').count();
  }

  async getRowText(rowIndex: number): Promise<string> {
    return (await this.row(rowIndex).innerText()).trim();
  }

  async getCellText(rowIndex: number, colIndex: number): Promise<string> {
    const cell = this.row(rowIndex).locator('td').nth(colIndex);
    return (await cell.innerText()).trim();
  }

  async clickRow(rowIndex: number): Promise<void> {
    await this.row(rowIndex).click();
  }

  async searchInTable(searchSelector: string, text: string): Promise<void> {
    await this.page.locator(searchSelector).fill(text);
    await this.page.locator(searchSelector).press('Enter');
  }

  async getColumnTexts(colIndex: number): Promise<string[]> {
    const cells = this.within('tbody tr').locator(`td:nth-child(${colIndex + 1})`);
    return cells.allInnerTexts();
  }

  async isRowPresent(text: string): Promise<boolean> {
    const count = await this.within(`tbody tr:has-text("${text}")`).count();
    return count > 0;
  }

  async sortByColumn(colHeaderSelector: string): Promise<void> {
    await this.within(colHeaderSelector).click();
  }

  async getHeaders(): Promise<string[]> {
    const headers = this.within('thead th');
    return (await headers.allInnerTexts()).map((h) => h.trim());
  }
}
