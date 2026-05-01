# Bank Statement Analyzer

A small client-side Next.js application for uploading a bank statement CSV, displaying transactions, filtering/searching them, and showing financial summaries.

## Tech Stack

- Next.js 15
- React 19
- TypeScript
- shadcn-ui
- PapaParse
- Zod
- Vitest

## How To Run

```bash
npm install
npm run dev
```

## How To Check

```bash
npm run lint
npx tsc --noEmit
npm run test
```

## Solution Notes

- CSV files are processed fully in the browser.
- Zod validates each row and invalid rows are skipped with readable reasons.
- Summary calculations are isolated in src/lib/statement.ts.
- The calculation logic is covered by a Vitest test.
- App state is handled locally with React state.

## Demo

[Demo link](https://doc2pay-bank-statement-analyzer.vercel.app/)

## Screenshot

![App screenshot](./screenshot.png)
