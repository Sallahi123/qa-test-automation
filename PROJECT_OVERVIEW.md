# Project Overview

A deeper look at the tech stack, structure, and how everything fits together — for
anyone who wants more detail than the README's quick summary.

## Languages & Technologies

| Technology | Where it's used |
|---|---|
| **JavaScript (ES Modules)** | All test code, page objects, and fixtures |
| **Node.js** | Runtime for running the test suite |
| **Playwright Test** | Test runner + browser automation framework |
| **YAML** | GitHub Actions workflow definition (`.github/workflows/playwright.yml`) |
| **Markdown** | Documentation (README, this file) |
| **JSON** | Package configuration (`package.json`, `package-lock.json`) |

No backend or database is involved — this is a pure test-automation project that
drives a real, already-running website (SauceDemo) through a browser.

## How It Works

### 1. Page Object Model (`pages/`)

Each page of the site under test gets its own class that wraps up the locators and
actions for that page. Tests never touch raw CSS selectors directly — they call
methods on these objects instead. This keeps tests readable and means that if the
site's HTML changes, only the page object needs updating, not every test.

- `LoginPage.js` — username/password fields, login button, error message
- `InventoryPage.js` — product list, add/remove to cart, sorting, cart badge
- `CartPage.js` — cart contents, checkout button
- `CheckoutPage.js` — shipping info form, order summary, confirmation

### 2. Fixtures (`fixtures.js`)

Playwright's fixture system is used to automatically create a fresh instance of
each page object for every test, so a test can just ask for `loginPage` or
`inventoryPage` as a parameter instead of constructing them manually. This file
also holds the shared test user credentials (`USERS`).

### 3. Tests (`tests/`)

Each spec file covers one feature area and reads top-to-bottom as a list of
real user scenarios:

- `login.spec.js` — valid login, locked-out account, missing fields, wrong password
- `inventory.spec.js` — adding/removing cart items, cart badge count, sorting by
  price and name
- `checkout.spec.js` — full purchase flow, subtotal/tax total math, required-field
  validation

### 4. Configuration (`playwright.config.js`)

Sets the base URL (`https://www.saucedemo.com`), configures three browser
engines (Chromium, Firefox, WebKit) to run the same tests against, and turns on
tracing so failed tests capture enough detail to debug afterward.

### 5. Continuous Integration (`.github/workflows/playwright.yml`)

On every push or pull request, GitHub spins up a fresh Ubuntu machine, installs
Node and the browsers, and runs the entire suite headless. The results (and an
HTML report) are attached to the run — this is what produces the green
checkmark visible on the repo and commits.

## Running It

```bash
npm install                              # install dependencies
npx playwright install                   # download browser binaries
npx playwright test                      # run everything, all 3 browsers
npx playwright test --project=chromium   # just one browser
npx playwright test --ui                 # interactive step-by-step mode
npx playwright test --headed             # watch real browser windows
npx playwright show-report               # view the last run's HTML report
```

## Why SauceDemo

[SauceDemo](https://www.saucedemo.com) is maintained by Sauce Labs specifically
as a safe, stable target for practicing test automation — it has known test
users (including one that's intentionally locked out, and one with UI bugs
built in), so it's a realistic stand-in for testing a real e-commerce checkout
flow without touching real accounts or payments.
