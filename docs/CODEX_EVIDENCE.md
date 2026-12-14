# ShopLedger: Codex Workshop Evidence Pack

## 1. Project Overview

**Project:** ShopLedger  
**Version:** 0.8.4  
**GitHub:** https://github.com/khushiiich/ShopLedger  
**Branch:** main

ShopLedger is a retail and wholesale billing application featuring inventory management, GST calculations, customer Khata, order management, invoice generation and secure admin export.

## 2. AI Tools Used

| Tool | Purpose |
|---|---|
| ChatGPT | Project guidance, understanding requirements, debugging assistance and reviewing results |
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

### Stage 4: Testing and Verification
- Added and updated automated regression tests.
- Verified invoice and GST calculations.
- Tested inventory and cancellation behaviour.
- Tested admin export authentication and settlement validation.
- Executed `npm test`.

**Test result:** 46 passed, 0 failed.

### Stage 5: Documentation and Publishing
- Prepared README.md and AGENTS.md.
- Added a safe empty database template.
- Added `.gitignore` rules to exclude private database and environment files.
- Published the repository publicly on GitHub.
- Created the initial Git commit: `28a5af2`.

## 4. Repository

https://github.com/khushiiich/ShopLedger

## 5. Current Status

- Source code published publicly.
- Automated tests passed.
- README and architecture documentation included.
- Live deployment: Not completed yet.
