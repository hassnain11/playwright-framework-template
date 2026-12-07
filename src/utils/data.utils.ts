import { faker } from '@faker-js/faker';

/** Random email with optional prefix: `pw.test.ab12c@example.com`. */
export function randomEmail(prefix = 'pw.test'): string {
  const suffix = faker.string.alphanumeric({ length: 5, casing: 'lower' });
  return `${prefix}.${suffix}@example.com`;
}

export function randomFullName(): string {
  return faker.person.fullName();
}

export function randomPhone(): string {
  return faker.phone.number({ style: 'international' });
}

/**
 * Random password meeting common complexity rules:
 * at least one uppercase, lowercase, digit, special character.
 */
export function randomPassword(length = 12): string {
  const min = Math.max(length, 8);
  const upper = faker.string.alpha({ length: 2, casing: 'upper' });
  const lower = faker.string.alpha({ length: 2, casing: 'lower' });
  const digits = faker.string.numeric(2);
  const special = faker.helpers.arrayElement(['!', '@', '#', '$', '%', '^', '&', '*']);
  const rest = faker.string.alphanumeric(Math.max(min - 7, 1));
  // Shuffle characters so the pattern is not predictable.
  return faker.helpers.shuffle([...upper, ...lower, ...digits, special, ...rest]).join('');
}

export function randomAlphanumeric(length: number): string {
  return faker.string.alphanumeric({ length, casing: 'mixed' });
}

export function randomNumber(min: number, max: number): number {
  return faker.number.int({ min, max });
}

export function randomFromArray<T>(arr: T[]): T {
  if (arr.length === 0) throw new Error('randomFromArray: array is empty');
  return faker.helpers.arrayElement(arr);
}

export function randomDate(start?: Date, end?: Date): Date {
  return faker.date.between({
    from: start ?? new Date(Date.now() - 365 * 24 * 60 * 60 * 1000),
    to: end ?? new Date(),
  });
}

export function randomCompanyName(): string {
  return faker.company.name();
}

/** Short alphanumeric id suitable for unique test data labels. */
export function uniqueId(): string {
  return faker.string.alphanumeric({ length: 8, casing: 'lower' });
}

export interface RandomUser {
  firstName: string;
  lastName: string;
  fullName: string;
  email: string;
  password: string;
  phone: string;
  company: string;
}

export function randomUser(): RandomUser {
  const firstName = faker.person.firstName();
  const lastName = faker.person.lastName();
  return {
    firstName,
    lastName,
    fullName: `${firstName} ${lastName}`,
    email: randomEmail(),
    password: randomPassword(),
    phone: randomPhone(),
    company: randomCompanyName(),
  };
}
