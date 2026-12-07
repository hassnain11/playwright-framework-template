import { test, expect } from '../../src/fixtures/test.fixture';
import { TestData } from '../../src/data';

test.describe('Authentication - Login', () => {
  for (const user of TestData.login.allLoginUsers) {
    test(`Login - ${user.scenario}`, async ({ page, loginPage }) => {
      await loginPage.navigateTo('/login');
      await loginPage.login(user.email, user.password);

      if (user.expectedResult === 'success') {
        await expect(page).toHaveURL(/dashboard/i);
      } else {
        const errorVisible = await loginPage.isErrorVisible();
        expect(errorVisible).toBe(true);
      }
    });
  }
});
