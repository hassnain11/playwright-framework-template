/** Dashboard page selectors. */
export const DashboardLocators = {
  root: '[data-testid="dashboard"], .dashboard, #dashboard',
  welcomeMessage: '.welcome, [data-testid="welcome"], h1.dashboard-title',
  userMenu: '[data-testid="user-menu"], .user-menu',
  logoutButton: '[data-testid="logout"], .logout',
  moduleNavItem: (name: string) => `nav a:has-text("${name}"), aside a:has-text("${name}")`,
} as const;
