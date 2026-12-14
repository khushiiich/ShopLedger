
# ShopLedger: Codex Workshop Evidence Pack

## 1. Project Overview

**Project:** ShopLedger  
**Version:** 0.8.4  
**GitHub:** https://github.com/khushiiich/ShopLedger  
**Live Demo:** https://shopledger-yqko.onrender.com  
**Branch:** main

ShopLedger is a retail and wholesale billing application featuring inventory management, GST calculations, customer Khata, order management, invoice generation and secure admin export.

## 2. AI Tools Used

| Tool | Purpose |
|---|---|
| ChatGPT | Project guidance, requirement understanding, debugging assistance and reviewing results |
| OpenAI Codex | Working with the existing codebase, code development and implementation tasks |

Exact model/version identifiers were not recorded and should be added only after verification.

## 3. Development Lifecycle

### Stage 1: Project Exploration
- Inspected the existing ShopLedger application.
- Reviewed the project structure and existing implementation.
- Identified areas requiring fixes and improvements.

### Stage 2: Planning and Architecture
- Reviewed application workflows.
- Prepared the architecture diagram at `docs/architecture.svg`.

### Stage 3: Implementation
- Corrected invoice and checkout pricing consistency.
- Fixed inventory availability validation.
- Corrected stock restoration during pending order cancellation.
- Improved admin export authentication using an environment secret.
- Added automatic database initialization from the example database.
- Added BOM handling for JSON database files.

### Stage 4: Testing and Verification

**Automated Tests**
- Executed `npm test`.
- Verified pricing and GST calculations.
- Tested inventory validation and order cancellation.
- Tested settlement validation.
- Tested admin export authentication.

**Automated Test Result:** 46 passed, 0 failed.

**Live Manual Testing**
- Verified live dashboard and product catalog.
- Placed cash order #1001 for ₹672.00.
- Generated and verified its GST invoice.
- Verified stock deduction.
- Verified order history.
- Placed Khata order #1002 for ₹199.50.
- Verified GST reconciliation with zero variance.
- Recorded a fictional UPI settlement of ₹199.50.
- Verified customer outstanding balance became ₹0.00.

### Stage 5: Documentation and Publishing
- Prepared README.md and AGENTS.md.
- Added fictional demo products and customer accounts.
- Added `.gitignore` rules to exclude private database and environment files.
- Published the repository publicly on GitHub.
- Created the initial Git commit: `28a5af2`.

## 4. Live Deployment

**Hosting Platform:** Render  
**Live URL:** https://shopledger-yqko.onrender.com  
**Deployed Application Commit:** `ef0553e`

Deployment completed successfully.

The live application was tested using fictional demo data.

## 5. Repository

https://github.com/khushiiich/ShopLedger

## 6. Current Project Status

- Public GitHub repository available.
- Live application deployed on Render.
- README and architecture documentation included.
- Codex Workshop Evidence Pack included.
- 46 automated tests passed.
- Live POS, invoice, inventory, GST reconciliation and Khata settlement flows verified.

**Storage Limitation:** The Render Free service uses temporary filesystem storage. Demo orders, stock changes and settlements may reset after service restarts or redeployments. The deployment is intended for portfolio demonstration, not production business transactions.
