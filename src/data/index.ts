import { validUsers, invalidUsers, allLoginUsers } from './login.data';

export const TestData = {
  login: { validUsers, invalidUsers, allLoginUsers },
} as const;

export type { LoginTestData } from './login.data';
