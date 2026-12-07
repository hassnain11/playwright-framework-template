/**
 * Login page selectors.
 * Use comma-separated fallbacks so the locator survives small markup
 * changes; narrow them to a single selector when you adopt this
 * template for a real application.
 */
export const LoginLocators = {
  // Form fields
  emailInput: 'input[name="email"], input[type="email"], #email',
  passwordInput: 'input[name="password"], input[type="password"], #password',

  // Actions
  loginButton: 'button[type="submit"], [data-testid="login-submit"]',
  forgotPasswordLink: 'a[href*="forgot"]',

  // Messages
  errorMessage: '.error-message, .alert-danger, [role="alert"]',
  successMessage: '.success-message, .alert-success',
} as const;
