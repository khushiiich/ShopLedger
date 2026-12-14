# Repository Guidelines

## Project Structure & Module Organization

This is a Node.js and Express application. `server.js` creates the app and mounts API routes from `routes/`. Business logic lives in `lib/` (orders, pricing, GST, coupons, inventory, ledger, reports, invoices, and JSON storage).

The browser interface and static assets are under `public/`. `config.js` contains shop settings and defaults. The `data/` directory contains the example database and the local writable database file. Tests live in `test/` and use Node.js built-in `node:test` and `node:assert/strict`.

Invoice and checkout calculations share `pricing.computeTotals()` so their totals, discounts, and GST stay aligned.

## Build, Test, and Development Commands

- `npm install` — install project dependencies.
- `npm start` — start the local server at the configured port (default `3000`).
- `npm test` — run the complete automated test suite using Node.js built-in test runner.
- `node --test` — directly execute the automated test suite.

There is no separate build, lint, or formatting command configured. Run the automated tests after making code changes.

## Coding Style & Naming Conventions

Match the existing CommonJS style (`require` and `module.exports`), use `var`, two-space indentation, and semicolons.

Use lower camel case for functions and variables. Route modules and library files use concise lowercase names such as `routes/orders.js` and `lib/pricing.js`.

Keep HTTP handling in route modules and reusable calculations or data operations in `lib/`. Avoid adding dependencies unless the change requires them.

## Testing Guidelines

The test suite uses Node.js built-in `node:test` and `node:assert/strict`.

Run tests using:

```bash
npm test
```

For changes to totals, coupons, GST, inventory, Khata, or invoices, add focused automated tests covering boundary cases and keeping invoice figures consistent with checkout and recorded order totals.

Record actual test results in the project evidence documentation. Do not claim tests passed unless they have been executed successfully.

## Commit & Pull Request Guidelines

Use short, imperative commit messages that describe the change, for example:

- `Align invoice GST with checkout`
- `Fix inventory validation`
- `Update Codex evidence documentation`

Pull requests should explain the behavior change, list verification performed, and include screenshots for visible interface changes.

Call out any changes to the persisted database structure or pricing behavior.

## Security & Data Handling

Do not commit real customer or transaction data, secrets, or admin credentials.

`data/db.json` is the application's writable store. Keep it out of version control and preserve a backup before manual edits. Use fictional demo data in the public example database.

Keep environment variables and admin credentials out of source code and Git commits.

Validate request data at the route boundary and keep generated HTML safe when rendering user-controlled values.