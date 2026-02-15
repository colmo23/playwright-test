# Playwright Test

A simple Playwright test example that verifies a login flow.

## Prerequisites

- [Node.js](https://nodejs.org/) (v16 or later)

## Setup

Install dependencies:

```bash
npm install
```

Install Playwright browsers:

```bash
npx playwright install
```

## Running Tests

```bash
npx playwright test
```

The test server starts automatically — no need to run it separately.

### Options

Run with detailed output:

```bash
npx playwright test --reporter=list
```

Run in headed mode (see the browser):

```bash
npx playwright test --headed
```

View the HTML test report after a run:

```bash
npx playwright show-report
```
