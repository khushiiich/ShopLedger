# Repository Guidelines

## Project Structure & Module Organization

This is a small Node.js and Express application. `server.js` creates the app and mounts API routes from `routes/`. Business logic lives in `lib/` (orders, pricing, GST, coupons, inventory, ledger, reports, invoices, and JSON storage). The browser interface and assets are under `public/`; `config.js` contains shop settings and defaults; `data/db.json` is the local record store. Tests live in `test/` and use Node.js built-in `node:test` and `node:assert/strict`. Invoice and checkout calculations share `pricing.computeTotals()` so their totals, discounts, and GST stay aligned.

## Build, Test, and Development Commands

- `npm start` — start the local server at the configured port (default `3000`).
- `node --test` — run the built-in test suite.
- `npm test` — currently a placeholder that exits with an error; use `node --test` to run tests.

There is no build, lint, or formatting command configured. Do not treat a successful install or server start as a substitute for testing business logic.

## Coding Style & Naming Conventions

Match the existing CommonJS style (`require` and `module.exports`), use `var`, two-space indentation, and semicolons. Use lower camel case for functions and variables; route modules and library files use concise lowercase names such as `routes/orders.js` and `lib/pricing.js`. Keep HTTP handling in route modules and reusable calculations or data operations in `lib/`. Avoid adding dependencies unless the change requires them.

## Testing Guidelines

The test suite uses Node.js built-ins; no external test framework, coverage target, or test naming pattern is established. For changes to totals, coupons, GST, inventory, khata, or invoices, add focused automated tests covering boundary cases and keeping invoice figures consistent with checkout and recorded order totals. Run them with `node --test`; do not claim `npm test` passes.

## Commit & Pull Request Guidelines

Git history was not available in this checkout, so no commit convention could be verified. Use a short, imperative summary (for example, `Align invoice GST with checkout`). Pull requests should explain the behavior change, list verification performed, and include screenshots for visible interface changes. Call out any changes to persisted `data/db.json` shape or pricing behavior.

## Security & Data Handling

Do not commit real customer or transaction data, secrets, or admin credentials. `data/db.json` is the application’s writable store; preserve a backup before manual edits. Validate request data at the route boundary and keep generated HTML safe when rendering user-controlled values.
