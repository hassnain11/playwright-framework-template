import { test as base } from '@playwright/test';
import { LoginPage } from '../pages/login.page';
import { DashboardPage } from '../pages/dashboard.page';
import { APIHelper } from '../core/base.api';
import { ENV } from '../config/environment';

/**
 * Register one property per page object and shared helper here.
 * Tests pick fixtures by destructuring, so each test only pays
 * the cost of what it uses.
 */
export type Fixtures = {
  loginPage: LoginPage;
  dashboardPage: DashboardPage;
  api: APIHelper;
};

export const test = base.extend<Fixtures>({
  loginPage: async ({ page }, use) => {
    await use(new LoginPage(page));
  },
  dashboardPage: async ({ page }, use) => {
    await use(new DashboardPage(page));
  },
  api: async ({}, use) => {
    const api = new APIHelper(ENV.API_BASE_URL, ENV.API_TOKEN || undefined);
    await use(api);
    await api.dispose();
  },
});

export { expect } from '@playwright/test';
