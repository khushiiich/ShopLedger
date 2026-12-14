# ShopLedger

**Version:** 0.8.4

## Live Demo

**Try ShopLedger:** https://shopledger-yqko.onrender.com

ShopLedger is deployed on Render. The live demo uses fictional sample products and customer accounts.

**Note:** This demo uses temporary storage. Orders, stock changes and settlements may reset after a service restart or redeployment. Do not use it for real business transactions.

ShopLedger is a retail and wholesale billing application with inventory management, GST calculations, customer credit tracking (Khata), order management, and settlement records.

## Features

- Retail and wholesale order management
- Product catalog and inventory tracking
- GST calculation based on product tax rates
- Coupon and discount support
- Customer Khata and credit tracking
- Invoice generation
- Stock reservation and restoration on cancellation
- Settlement tracking
- Protected admin database export
- Automated tests using Node.js test runner

## Tech Stack

- Node.js
- Express.js
- JavaScript
- JSON-based data storage
- HTML, CSS, JavaScript
- Node.js built-in test runner

## Requirements

- Node.js
- npm

## Installation

Clone the repository:

```bash
git clone https://github.com/khushiiich/ShopLedger.git
cd ShopLedger
```

Install dependencies:

```bash
npm install
```

Create your local database file from the example:

```bash
copy data\db.example.json data\db.json
```

For PowerShell, run the command from the project root.

## Run the Application

```bash
npm start
```

Open:

```text
http://localhost:3000
```

## Run Tests

```bash
npm test
```

## Admin Export Security

The admin export endpoint requires a secret stored in the `SHOPLEDGER_ADMIN_KEY` environment variable.

For PowerShell:

```powershell
$env:SHOPLEDGER_ADMIN_KEY="your-generated-secret"
npm start
```

Send the secret using the HTTP Authorization header:

```text
Authorization: Bearer your-generated-secret
```

Never commit real secrets or environment files to GitHub.

## Database and Privacy

- `data/db.example.json` is the safe empty database template.
- `data/db.json` is the local application database.
- The local database and private business records must not be committed.
- Create your own `data/db.json` using the example file before running the application.

## Project Status

The application includes automated regression tests for pricing, invoices, inventory, order cancellation, settlements, and admin export security.

Run `npm test` to verify the project.


