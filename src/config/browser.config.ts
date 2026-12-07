import { chromium, firefox, webkit, BrowserType } from '@playwright/test';
import type { SupportedBrowserName } from './environment';

export type SupportedBrowser = SupportedBrowserName;

interface BrowserEntry {
  engine: BrowserType;
  /** Matches a Playwright `devices` key for sensible defaults */
  deviceName: 'Desktop Chrome' | 'Desktop Firefox' | 'Desktop Safari';
}

const BROWSER_MAP: Record<SupportedBrowser, BrowserEntry> = {
  chromium: { engine: chromium, deviceName: 'Desktop Chrome' },
  firefox: { engine: firefox, deviceName: 'Desktop Firefox' },
  webkit: { engine: webkit, deviceName: 'Desktop Safari' },
};

/**
 * Resolve a browser name to its Playwright engine + device descriptor.
 * Throws if the name is not supported.
 */
export function getBrowser(name: SupportedBrowser): BrowserEntry {
  const entry = BROWSER_MAP[name];
  if (!entry) {
    throw new Error(
      `Unsupported browser: "${name}". Expected one of: ${Object.keys(BROWSER_MAP).join(', ')}.`,
    );
  }
  return entry;
}
