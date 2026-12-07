import rawUsers from './users.json';

export interface LoginTestData {
  email: string;
  password: string;
  scenario: string;
  expectedResult: 'success' | 'failure';
}

interface UsersJSON {
  validUsers: LoginTestData[];
  invalidUsers: LoginTestData[];
}

function assertUser(u: unknown, bucket: string, i: number): LoginTestData {
  const user = u as Partial<LoginTestData>;
  const where = `users.json ${bucket}[${i}]`;
  if (typeof user.email !== 'string') throw new Error(`${where}: email must be a string`);
  if (typeof user.password !== 'string') throw new Error(`${where}: password must be a string`);
  if (typeof user.scenario !== 'string' || user.scenario.length === 0) {
    throw new Error(`${where}: scenario is required`);
  }
  if (user.expectedResult !== 'success' && user.expectedResult !== 'failure') {
    throw new Error(`${where}: expectedResult must be "success" or "failure"`);
  }
  return user as LoginTestData;
}

const parsed = rawUsers as UsersJSON;
if (!Array.isArray(parsed.validUsers) || !Array.isArray(parsed.invalidUsers)) {
  throw new Error('users.json must have "validUsers" and "invalidUsers" arrays');
}

export const validUsers: readonly LoginTestData[] = parsed.validUsers.map((u, i) =>
  assertUser(u, 'validUsers', i),
);
export const invalidUsers: readonly LoginTestData[] = parsed.invalidUsers.map((u, i) =>
  assertUser(u, 'invalidUsers', i),
);
export const allLoginUsers: readonly LoginTestData[] = [...validUsers, ...invalidUsers];
