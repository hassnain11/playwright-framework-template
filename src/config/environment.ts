import * as path from 'path';
import * as dotenv from 'dotenv';

dotenv.config({ path: path.resolve(process.cwd(), '.env') });

export type Environment = 'qa' | 'staging' | 'prod';
export type SupportedBrowserName = 'chromium' | 'firefox' | 'webkit';

const VALID_ENVIRONMENTS: readonly Environment[] = ['qa', 'staging', 'prod'] as const;
const VALID_BROWSERS: readonly SupportedBrowserName[] = ['chromium', 'firefox', 'webkit'] as const;

function requireEnv<T extends string>(name: string, allowed: readonly T[], fallback: T): T {
  const raw = (process.env[name] ?? fallback).toLowerCase() as T;
  if (!allowed.includes(raw)) {
    throw new Error(
      `Invalid ${name}: "${process.env[name]}". Expected one of: ${allowed.join(', ')}.`,
    );
  }
  return raw;
}

function toInt(name: string, fallback: number): number {
  const raw = process.env[name];
  if (raw === undefined || raw === '') return fallback;
  const n = Number(raw);
  if (!Number.isFinite(n) || n < 0) {
    throw new Error(`Invalid ${name}: "${raw}". Expected a non-negative integer (ms).`);
  }
  return n;
}

function toBool(name: string, fallback: boolean): boolean {
  const raw = process.env[name];
  if (raw === undefined || raw === '') return fallback;
  return /^(1|true|yes|on)$/i.test(raw.trim());
}

const TEST_ENV: Environment = requireEnv('TEST_ENV', VALID_ENVIRONMENTS, 'qa');
const BROWSER: SupportedBrowserName = requireEnv('BROWSER', VALID_BROWSERS, 'chromium');

const URL_MAP: Record<Environment, string | undefined> = {
  qa: process.env.QA_URL,
  staging: process.env.STAGING_URL,
  prod: process.env.PROD_URL,
};

const BASE_URL = URL_MAP[TEST_ENV];
if (!BASE_URL) {
  throw new Error(
    `No URL configured for TEST_ENV="${TEST_ENV}". Set ${TEST_ENV.toUpperCase()}_URL in .env`,
  );
}

export const ENV = {
  TEST_ENV,
  BASE_URL,
  BROWSER,
  HEADLESS: toBool('HEADLESS', true),
  TIMEOUT: toInt('TIMEOUT', 30_000),
  EXPECT_TIMEOUT: toInt('EXPECT_TIMEOUT', 10_000),
  ACTION_TIMEOUT: toInt('ACTION_TIMEOUT', 10_000),
  NAVIGATION_TIMEOUT: toInt('NAVIGATION_TIMEOUT', 15_000),
  API_BASE_URL: process.env.API_BASE_URL ?? '',
  API_TOKEN: process.env.API_TOKEN ?? '',
} as const;

export type EnvConfig = typeof ENV;
