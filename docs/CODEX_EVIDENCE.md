# ShopLedger: Codex Workshop Evidence Pack

## 1. Project Overview

**Project:** ShopLedger  
**Version:** 0.8.4  
**GitHub Repository:** https://github.com/khushiiich/ShopLedger  
**Live Demo:** https://shopledger-yqko.onrender.com  
**Branch:** main

ShopLedger is a retail and wholesale billing application designed to support billing operations, inventory management, GST calculations, customer Khata (credit ledger), order management, invoice generation, and secure admin data export.

The project focuses on improving billing accuracy, inventory validation, transaction handling, and the reliability of existing application workflows.

## 2. AI Tools and Model Usage

| AI Tool | Purpose |
|---|---|
| ChatGPT | Requirement understanding, project guidance, debugging assistance, reviewing implementation, and documentation support |
| OpenAI Codex | Working with the existing codebase, code development, implementation tasks, and project improvements |

**Model and Reasoning-Effort Disclosure:**

Exact model identifiers, model versions, and reasoning-effort settings were not recorded in the available project evidence. They have not been inferred or added without verification.

## 3. Eight-Stage Development Lifecycle

### Stage 1: Understand

- Explored the existing ShopLedger application.
- Understood its retail and wholesale billing workflows.
- Identified important application areas, including pricing, GST, inventory, orders, customer Khata, invoices, and admin exports.
- Identified areas requiring improvements in calculation consistency, stock handling, and security.

### Stage 2: Plan

- Reviewed the existing project structure and implementation.
- Identified the required code fixes and improvements.
- Prioritized billing accuracy, inventory correctness, data handling, and secure admin access.
- Planned implementation and verification tasks.

### Stage 3: Design and Architecture

- Reviewed how the application server, routes, business logic, database storage, and frontend interact.
- Prepared the application architecture diagram at `docs/architecture.svg`.
- Maintained shared pricing calculations through `pricing.computeTotals()` to keep checkout and invoice totals consistent.
- Reviewed the application's existing modules to keep changes aligned with its architecture.

### Stage 4: Build and Implement

Implemented the following improvements:

- Corrected invoice and checkout pricing consistency.
- Fixed inventory availability validation.
- Corrected stock restoration during pending order cancellation.
- Improved admin export authentication using an environment-based secret.
- Added automatic database initialization from the example database.
- Added UTF-8 BOM handling for JSON database files.
- Added fictional demo products and customer accounts.
- Updated application configuration and demo-facing information.

### Stage 5: Test and Verify

**Automated Testing**

- Executed the automated test suite using `npm test`.
- Verified pricing and GST calculations.
- Tested coupon and discount boundary conditions.
- Tested inventory validation and order cancellation.
- Tested settlement validation.
- Tested admin export authentication.
- Verified missing, incorrect, malformed, and query-string-only credentials are rejected.

**Automated Test Results:**

| Metric | Result |
|---|---:|
| Total tests | 46 |
| Passed | 46 |
| Failed | 0 |
| Skipped | 0 |
| Cancelled | 0 |

**Live Manual Testing**

The deployed application was tested using fictional demo data.

- Verified the live dashboard and product catalog.
- Placed cash order #1001 for ₹672.00.
- Generated and verified the GST invoice.
- Verified inventory deduction after the order.
- Verified the order history.
- Placed Khata order #1002 for ₹199.50.
- Verified GST reconciliation with zero variance.
- Recorded a fictional UPI settlement of ₹199.50.
- Verified that the customer's outstanding balance became ₹0.00.

### Stage 6: Review, Security, and Documentation

- Reviewed the implemented changes and test results.
- Updated repository instructions in `AGENTS.md`.
- Prepared the project README and deployment documentation.
- Added `.gitignore` rules to exclude private database and environment files.
- Kept real customer records, transaction data, and admin credentials out of the public repository.
- Used fictional demo data for the public example database.
- Documented the application's temporary storage limitation.

### Stage 7: Deploy and Validate

**Hosting Platform:** Render  
**Live URL:** https://shopledger-yqko.onrender.com  
**Deployed Application Commit:** `ef0553e`

- Deployed the application successfully on Render.
- Verified the live dashboard and application workflows.
- Tested cash billing, invoice generation, inventory updates, Khata transactions, and settlements.
- Verified GST reconciliation and order history using fictional demo data.
- Published the public GitHub repository.

### Stage 8: Automate

Implemented continuous integration using GitHub Actions.

**Workflow File:** `.github/workflows/ci.yml`

Automation configuration:

- Configured the workflow to run on pushes to the `main` branch.
- Configured the workflow to run on pull requests targeting `main`.
- Set up an Ubuntu environment.
- Configured Node.js 22.
- Automated repository checkout.
- Automated dependency installation using `npm ci`.
- Automated test execution using `npm test`.

**Verified GitHub Actions Run:**

- Workflow: ShopLedger CI
- Job: Run Automated Tests
- Trigger: Push
- Commit: `fcc6445`
- Workflow status: Succeeded
- Test result: 46 passed, 0 failed
- Skipped tests: 0

The successful workflow execution confirms that automated tests run through GitHub Actions after a push to the main branch.

## 4. GitHub Repository and Commit History

**Public Repository:** https://github.com/khushiiich/ShopLedger

Important project commits include:

| Commit | Description |
|---|---|
| `28a5af2` | Initial project commit |
| `a215e4a` | Prepare database initialization for deployment |
| `c6df0cf` | Handle BOM in database JSON files |
| `ef0553e` | Add fictional demo products and customers |
| `54f006f` | Update README with live demo and deployment notes |
| `e163759` | Update Codex Evidence Pack |
| `5ec901d` | Update repository guidelines and test instructions |
| `fcc6445` | Add GitHub Actions CI workflow |

The repository is public and includes commit history, `AGENTS.md`, project documentation, architecture diagram, automated tests, and the CI workflow.

## 5. Current Project Status

- Public GitHub repository available.
- Live application deployed on Render.
- README and architecture documentation included.
- Updated `AGENTS.md` repository guidelines included.
- Codex Workshop Evidence Pack included.
- Eight development lifecycle stages documented.
- 46 automated tests passed with zero failures.
- GitHub Actions CI workflow successfully executed.
- Live POS, invoice, inventory, GST reconciliation, and Khata settlement flows verified.
- Fictional demo products and customers included.

## 6. Deployment and Storage Limitation

The Render Free service uses temporary filesystem storage.

Demo orders, stock changes, and settlements may reset after service restarts or redeployments. The deployment is intended for portfolio demonstration and testing, not production business transactions.

No real customer or financial transaction data should be entered into the public demo.

## 7. Project Links

**GitHub Repository:**  
https://github.com/khushiiich/ShopLedger

**Live Application:**  
https://shopledger-yqko.onrender.com

**Codex Evidence Pack:**  
https://github.com/khushiiich/ShopLedger/blob/main/docs/CODEX_EVIDENCE.md

**Architecture Diagram:**  
https://github.com/khushiiich/ShopLedger/blob/main/docs/architecture.svg

**GitHub Actions:**  
https://github.com/khushiiich/ShopLedger/actions

---

**Project:** ShopLedger  
**Workshop:** OpenAI × GeeksforGeeks Build with Codex  
**Submission Type:** Individual Project