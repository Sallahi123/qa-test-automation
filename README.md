# QA Test Automation — SauceDemo

End-to-end test suite for [SauceDemo](https://www.saucedemo.com), a public demo e-commerce
site built for automation practice. Written with [Playwright](https://playwright.dev) using
the Page Object Model, and run automatically on every push via GitHub Actions.

This project moves my manual functional testing background (test case design, bug
documentation) into automated, repeatable browser tests across Chromium, Firefox, and WebKit.

## What's covered

| Suite | File | Scenarios |
|---|---|---|
| Login | `tests/login.spec.js` | valid login, locked-out user, missing credentials, wrong password |
| Inventory | `tests/inventory.spec.js` | add/remove cart items, cart badge count, sort by price and name |
| Checkout | `tests/checkout.spec.js` | full checkout flow, subtotal/tax total validation, required-field errors |

## Structure

```
pages/       Page Object Model classes (LoginPage, InventoryPage, CartPage, CheckoutPage)
tests/       Test specs, one file per feature area
fixtures.js  Custom Playwright fixtures wiring page objects into tests + test user data
```

## Running locally

```bash
npm install
npx playwright install   # downloads browser binaries
npx playwright test              # run all tests, all browsers
npx playwright test --project=chromium   # run on Chromium only
npx playwright test --ui          # interactive UI mode
npx playwright show-report        # view the HTML report after a run
```

## Continuous Integration

Every push and pull request triggers `.github/workflows/playwright.yml`, which installs
dependencies, installs browsers, and runs the full suite headless on Ubuntu. The HTML report
is uploaded as a build artifact.

## Why SauceDemo

SauceDemo is maintained by Sauce Labs specifically as a safe, stable target for practicing
test automation — no real accounts, payments, or data involved.
