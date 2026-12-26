# Quotes & Statements for DooTask

Enterprise B2B CPQ quoting and customer statement/invoice confirmation plugin for DooTask v2, built with a **100% MoonBit 1.0 Native** single-binary backend (SQLite WAL) and a **React 19 + Tailwind v4 + Radix UI** frontend.

## Key Capabilities

- **Product & Service Price Catalog**: Manage SKUs, specifications, units, standard unit prices, default tax rates, and internal cost prices for live margin simulation, with one-click line insertion and `.xlsx` import/export.
- **Professional Quotes & Periodic Statements (Invoices)**:
  - Dual document modes: **Sales Quote** and **Periodic Statement / Commercial Invoice**.
  - Automatic multi-line calculation: quantity × unit price, per-line & order-level discounts, multi-currency (`CNY` / `USD` / `EUR` / `HKD`), tax-exclusive / VAT separation (`0%` / `6%` / `9%` / `13%`), and internal gross profit/margin preview (strictly hidden from external customers).
  - **Multi-Version Revisions (`v1 → v2 → v3`)**: Clone any quote into a new revision with full history and delta comparison without overwriting previous proposals.
- **Login-Free Customer Portal, E-Signature & SHA-256 Tamper Lock**:
  - Cryptographically random share links (`/apps/quotes/q/:token`) with optional passcode, expiry date, QR code, iframe embed snippet, and view tracking.
  - Customers can review quotes without logging in, sign via **HTML5 Canvas handwritten signature** or one-click stamp confirmation, or submit revision feedback.
  - Confirmation locks the quote with a server-side **SHA-256 content digest** (`HTTP 409 QUOTE_LOCKED` on mutation attempts) and sends instant DooTask notifications to the sales owner.
- **A4 Print/PDF, DooTask Task Triggers & Dual-Sheet Excel Export**:
  - Commercial A4 print/PDF sheet with company header, bank transfer details, RMB Chinese uppercase amount, terms, and verified signature certificate.
  - One-click DooTask `addTask` for contract/billing follow-up, and dual-sheet `.xlsx` export via 60s one-time download link.

## Quick Development

```bash
# Backend tests (MoonBit Native)
cd src/backend && moon test --target native

# Frontend typecheck & build
cd src/frontend && npx tsc --noEmit && pnpm build

# Docker image (<= 35 MB)
docker build -t dootask/quotes:0.1.0 -f src/Dockerfile src
```
