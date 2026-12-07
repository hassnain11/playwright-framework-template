import { test, expect } from '../../src/fixtures/test.fixture';

test.describe('Smoke', () => {
  test('App loads successfully', async ({ page }) => {
    await page.goto('/');
    await expect(page).not.toHaveURL(/error|404|500/i);
  });

  test('Login page accessible', async ({ loginPage }) => {
    await loginPage.navigateTo('/login');
    await expect(loginPage.getPage()).toHaveURL(/login/i);
  });
});
