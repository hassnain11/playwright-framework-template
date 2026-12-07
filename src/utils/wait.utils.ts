import { Page, Response, expect } from '@playwright/test';

/** Wait for a network response that matches the given URL pattern. */
export async function waitForAPIResponse(
  page: Page,
  urlPattern: string | RegExp,
  timeout = 15_000,
): Promise<Response> {
  return page.waitForResponse(
    (resp) => {
      const url = resp.url();
      return typeof urlPattern === 'string' ? url.includes(urlPattern) : urlPattern.test(url);
    },
    { timeout },
  );
}

/** Wait until the page's network is idle. */
export async function waitForNetworkIdle(page: Page, timeout = 15_000): Promise<void> {
  await page.waitForLoadState('networkidle', { timeout });
}

export interface RetryOptions {
  timeout?: number;
  interval?: number;
  message?: string;
}

/** Repeatedly invoke `fn` until it returns truthy or times out. */
export async function retryUntil(
  fn: () => Promise<boolean> | boolean,
  options: RetryOptions = {},
): Promise<void> {
  const timeout = options.timeout ?? 10_000;
  const interval = options.interval ?? 250;
  const started = Date.now();
  // eslint-disable-next-line no-constant-condition
  while (true) {
    const result = await fn();
    if (result) return;
    if (Date.now() - started >= timeout) {
      throw new Error(options.message ?? `retryUntil: timed out after ${timeout}ms`);
    }
    await new Promise((r) => setTimeout(r, interval));
  }
}

/** Wait until a toast/alert with the given text is visible. */
export async function waitForToastMessage(
  page: Page,
  text: string,
  timeout = 10_000,
): Promise<void> {
  const toast = page
    .locator('.toast, [role="alert"], .notification, .snackbar')
    .filter({ hasText: text })
    .first();
  await expect(toast).toBeVisible({ timeout });
}
