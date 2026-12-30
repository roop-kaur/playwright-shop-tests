# Playwright shop tests

UI and API tests for the practice shop [Automation Exercise](https://automationexercise.com), written with Playwright and TypeScript.

## Covered

- Search, category and product page
- Cart: price, quantity, total and removing a product
- Login
- Checkout: order review, payment and order confirmation
- Products API

## Run

```bash
npm ci
npx playwright install
cp .env.example .env   # then fill in a test account for the login test
npm test
```

| Command | What it does |
| --- | --- |
| `npm test` | All tests in Chromium, Firefox and WebKit |
| `npm run test:smoke` | Only the most important tests |
| `npm run test:ui` | Playwright UI mode |
| `npm run report` | Opens the last HTML report |

Without a test account in `.env`, the login test is skipped.

## Structure

- `pages/`: page objects with locators and actions
- `fixtures/test.ts`: gives each test its page objects, creates a customer for checkout tests and blocks ads
- `test-data/`: product, customer and card data used by the tests
- `tests/`: the tests
- `.github/workflows/`: runs the tests on every push and pull request to `main`
