# Adding a New Module

Everything you need to add a new page or feature to this framework.
Takes about 5 minutes once you know the drill.

> Example throughout: adding a **Products** module with list + detail pages.

---

## Step 1. Define Locators

Create `src/locators/products.locators.ts`:

```ts
export const ProductsLocators = {
  // list
  list: '[data-testid="products-list"]',
  row: '[data-testid="product-row"]',
  searchInput: 'input[name="q"]',
  addButton: '[data-testid="product-add"]',

  // detail / form
  nameInput: 'input[name="name"]',
  priceInput: 'input[name="price"]',
  saveButton: 'button[type="submit"]',
  successToast: '.toast-success',
} as const;
```

Then re-export it from `src/locators/index.ts`:

```ts
export { ProductsLocators } from './products.locators';
```

> Tip: use comma-separated fallbacks (`input[name="name"], #name`) while
> the markup is in flux; tighten them once the selectors stabilize.

---

## Step 2. Build the Page Object

Create `src/pages/products.page.ts`:

```ts
import { BasePage } from '../core/base.page';
import { ProductsLocators } from '../locators';

export class ProductsPage extends BasePage {
  async open() {
    await this.navigateTo('/products');
  }

  async search(term: string) {
    await this.actions.fill(ProductsLocators.searchInput, term);
    await this.actions.pressKey('Enter');
  }

  async clickAdd() {
    await this.actions.click(ProductsLocators.addButton);
  }

  async createProduct(name: string, price: string) {
    await this.clickAdd();
    await this.actions.fill(ProductsLocators.nameInput, name);
    await this.actions.fill(ProductsLocators.priceInput, price);
    await this.actions.click(ProductsLocators.saveButton);
  }

  async getRowCount(): Promise<number> {
    return this.actions.getCount(ProductsLocators.row);
  }
}
```

---

## Step 3. (Optional) Test Data

Create `src/data/products.json`:

```json
{
  "validProducts": [
    { "name": "Widget", "price": "9.99", "scenario": "Standard product" }
  ]
}
```

And a typed loader `src/data/products.data.ts`:

```ts
import raw from './products.json';

export interface ProductTestData {
  name: string;
  price: string;
  scenario: string;
}

export const validProducts: readonly ProductTestData[] =
  (raw as { validProducts: ProductTestData[] }).validProducts;
```

Register it in `src/data/index.ts`:

```ts
import { validUsers, invalidUsers, allLoginUsers } from './login.data';
import { validProducts } from './products.data';

export const TestData = {
  login: { validUsers, invalidUsers, allLoginUsers },
  products: { validProducts },
} as const;
```

---

## Step 4. Register the Fixture

Edit `src/fixtures/test.fixture.ts`:

```ts
import { ProductsPage } from '../pages/products.page';

export type Fixtures = {
  loginPage: LoginPage;
  dashboardPage: DashboardPage;
  productsPage: ProductsPage;   // ⬅️  add
  api: APIHelper;
};

export const test = base.extend<Fixtures>({
  // existing fixtures …
  productsPage: async ({ page }, use) => {
    await use(new ProductsPage(page));
  },
});
```

---

## Step 5. Write Tests

Create `tests/crud/products.spec.ts`:

```ts
import { test, expect } from '../../src/fixtures/test.fixture';
import { TestData } from '../../src/data';
import { randomUser } from '../../src/utils/data.utils';

test.describe('Products — CRUD', () => {
  test('Create product', async ({ productsPage }) => {
    const user = randomUser();
    await productsPage.open();
    await productsPage.createProduct(`${user.company} Widget`, '9.99');
    expect(await productsPage.getRowCount()).toBeGreaterThan(0);
  });

  for (const p of TestData.products.validProducts) {
    test(`Create - ${p.scenario}`, async ({ productsPage }) => {
      await productsPage.open();
      await productsPage.createProduct(p.name, p.price);
    });
  }
});
```

Also add validation tests in `tests/validation/products.spec.ts` and
end-to-end flows in `tests/e2e/`.

---

## Checklist

- [ ] Locators file created + exported from `src/locators/index.ts`
- [ ] Page object extends `BasePage`, uses `BaseActions` for interactions
- [ ] Test data (JSON + typed loader) added to `TestData`
- [ ] Page registered in `src/fixtures/test.fixture.ts`
- [ ] Tests live under the correct folder (`crud` / `validation` / `e2e` / `smoke`)

That's it — the core framework handles the rest.
