# 2026 1099 Threshold & E-File Checker (`1099-threshold-checker-2026`)

A standalone, zero-dependency HTML/CSS/JS operations utility by **[Wealthy Minded](https://wealthyminded.co)** for checking federal 2026 information-return thresholds (filed in early 2027), tracking the 10+ combined IRS e-file mandate, and estimating 2027 late-filing penalty exposure.

> **Disclaimer:** Informational operations tool only — **not tax, accounting, or legal advice**. Always verify entity exemptions (such as W-9 status and payment-card exclusions), state filing requirements, and official IRS instructions with a qualified tax professional.

## What It Does

1. **Form 1099-NEC & Form 1099-MISC Checker:** Evaluates single payees using integer-cent arithmetic against exact federal 2026 payment thresholds:
   - **Form 1099-NEC (Box 1a, incl. attorney fees for services):** `$2,000` threshold — recipient & IRS deadline **Feb 1, 2027** (no automatic extension).
   - **Form 1099-MISC Box 1 (Rents) & Box 3 (Prizes, awards, other income):** `$2,000` threshold.
   - **Form 1099-MISC Box 2 (Royalties) & Box 8 (Substitute payments):** `$10` threshold.
   - **Form 1099-MISC Box 10 (Gross proceeds paid to an attorney):** `$600` threshold.
2. **Form 1099-K Checker + Optional State Override + TPSO Flag:** Evaluates the federal dual test (**`>$20,000` AND `>200` transactions**) alongside an optional user-entered state dollar threshold, minimum transaction count, and custom note. Defaults to **recipient check only** (unchecked TPSO flag) so solo sellers checking their own Stripe, Gumroad, or Ko-fi accounts do not inflate their e-file return total or penalty estimate; platforms/TPSOs filing 1099-Ks themselves can opt in with one checkbox.
3. **Combined 2026 Batch Ledger & E-File Mandate (`10+`):** Aggregates triggered filer returns plus any additional information returns (e.g., W-2, 1099-INT/DIV) to flag when the **10+ combined returns** e-file mandate applies, while tracking non-TPSO 1099-K recipient alerts separately.
4. **2027 Late Penalty Tier Estimator:** Calculates per-return and batch exposure (or custom return count override, honored in plain-text summary copy) across all four federal tiers:
   - `$60` (`<= 30` days late)
   - `$130` (`31` days – Aug 1, 2027)
   - `$340` (after Aug 1, 2027 / unfiled)
   - `$690` (intentional disregard)

## Inputs & Outputs

- **Inputs:** Payment category/box, 2026 dollar totals, 1099-K gross volume & transaction count, optional state override threshold/min-tx/note, optional TPSO filer flag (unchecked by default), optional count of additional 2026 information returns, and optional custom penalty return count override.
- **Outputs:** Instant browser-side filing trigger status, headroom/overage amount, deadline flags, combined e-file mandate status, 4-tier late penalty exposure table, and one-click plain-text summary copy. All entries remain strictly on your device (zero tracking, zero external CDNs, zero network requests).

## Quickstart

### Run Offline in Any Browser
1. Download `index.html` (or click GitHub's **Download raw file** button).
2. Double-click `index.html` to open it locally in Chrome, Safari, Edge, or Firefox — no server, account, or install required.

### Run Automated Self-Tests (Node.js 18+)
```bash
node tools/1099-threshold-checker-2026/check.cjs
```

## Provenance & Support

- **Original Build (AI-Assisted):** Written from scratch for Wealthy Minded with AI assistance; zero third-party source code or runtime dependencies.
- **Website:** [https://wealthyminded.co](https://wealthyminded.co)
- **Contact:** [info@wealthyminded.co](mailto:info@wealthyminded.co)
