# Playwright + TypeScript Automation Framework

A reusable, project-agnostic Playwright + TypeScript QA automation framework.
Clone, swap in your app's locators/pages/data, and start writing tests —
the foundation (core, components, utils, config, CI) stays untouched.

---

## Quick Start

```bash
# 1. Clone
git clone <this-repo> my-app-tests
cd my-app-tests

# 2. Install
npm install
npx playwright install

# 3. Configure
cp .env.example .env
# edit .env: set TEST_ENV, QA_URL / STAGING_URL / PROD_URL, BROWSER, etc.

# 4. Run
npm test
```

---

## Folder Structure

```
playwright-framework/
├── src/
│   ├── config/        # ⚙️  env + browser resolution
│   ├── core/          # 🔒 base classes — NEVER change per project
│   ├── components/    # 🧩 reusable UI components (table, modal, form, …)
│   ├── utils/         # 🛠  faker, waits, dates, files, strings
│   ├── locators/      # 📍 APP-SPECIFIC selectors
│   ├── pages/         # 📄 APP-SPECIFIC page objects
│   ├── data/          # 📦 APP-SPECIFIC test data
│   └── fixtures/      # 🔌 Playwright test fixtures (register page objects)
├── tests/
│   ├── auth/          # Login / signup / auth flows
│   ├── crud/          # Create-Read-Update-Delete per module
│   ├── validation/    # Field-level validation tests
│   ├── e2e/           # End-to-end user journeys
│   └── smoke/         # Smoke tests
├── .github/workflows/ # CI pipeline
└── docs/              # Contributor guides
```

**Rule of thumb:** when you adapt this framework to a new project,
only these change: `src/locators/`, `src/pages/`, `src/data/`,
`src/fixtures/test.fixture.ts`, and `tests/`. Everything else is reusable.

---

## Configuration

All environment configuration lives in `.env` (gitignored). Example values
are in `.env.example`.

| Variable             | Purpose                                     | Default   |
| -------------------- | ------------------------------------------- | --------- |
| `TEST_ENV`           | `qa` \| `staging` \| `prod`                 | `qa`      |
| `BROWSER`            | `chromium` \| `firefox` \| `webkit`         | `chromium`|
| `HEADLESS`           | `true` / `false`                            | `true`    |
| `QA_URL` etc.        | Base URL for each environment               | —         |
| `TIMEOUT`            | Global test timeout (ms)                    | `30000`   |
| `EXPECT_TIMEOUT`     | `expect()` timeout (ms)                     | `10000`   |
| `ACTION_TIMEOUT`     | Action timeout (ms)                         | `10000`   |
| `NAVIGATION_TIMEOUT` | Navigation timeout (ms)                     | `15000`   |
| `API_BASE_URL`       | Base URL for `APIHelper`                    | —         |
| `API_TOKEN`          | Bearer token for `APIHelper`                | —         |

The resolved config is exposed as a single frozen object:

```ts
import { ENV } from '@config/environment';
```

---

## Running Tests

```bash
npm test                 # all tests, default browser from .env
npm run test:headed      # with a visible browser
npm run test:debug       # Playwright inspector
npm run test:ui          # Playwright UI mode

npm run test:chromium    # force Chromium
npm run test:firefox     # force Firefox
npm run test:webkit      # force WebKit

npm run test:smoke       # tests/smoke/*
npm run test:auth        # tests/auth/*
npm run test:crud        # tests/crud/*
npm run test:validation  # tests/validation/*
npm run test:e2e         # tests/e2e/*

npm run typecheck        # TypeScript only, no test run
```

---

## Reports

### HTML (built-in)
```bash
npm run report
```

### Allure
```bash
npm run allure:report    # generate + open
```

Screenshots, videos and traces are captured **only on failure** and
land under `test-results/`.

---

## Adding a New Module / Page

See [docs/ADDING-NEW-MODULE.md](docs/ADDING-NEW-MODULE.md) for a
step-by-step walkthrough.

---

## Key Design Principles

1. **Core never changes.** `src/core/` and `src/utils/` are
   project-agnostic — no app-specific logic.
2. **Four folders for app work.** `locators/`, `pages/`, `data/`,
   `fixtures/`, plus `tests/` — everything else is reusable.
3. **Components take a `rootSelector`.** Shared components adapt to any
   app's markup.
4. **Data-driven.** JSON for raw data, TypeScript for validation + types.
5. **Strict TypeScript.** All data validated, all interfaces typed.
6. **Readable tests.** `loginPage.login(email, password)` reads like
   plain English.
