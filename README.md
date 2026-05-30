This is a [Next.js](https://nextjs.org) project bootstrapped with [`create-next-app`](https://nextjs.org/docs/app/api-reference/cli/create-next-app).

## Getting Started

First, run the development server:

```bash
npm run dev
# or
yarn dev
# or
pnpm dev
# or
bun dev
```

Open [http://localhost:3000](http://localhost:3000) with your browser to see the result.

## E2E Tests (Playwright)

End-to-end browser tests are written with [Playwright](https://playwright.dev) and live in `e2e/`.

### Prerequisites

1. **Install dependencies** (already done if you ran `npm install`):
   ```bash
   npm install
   npx playwright install chromium
   ```

2. **Backend** (optional for current tests): the waitlist form uses a Next.js API route with
   in-memory storage — no external backend is required to run the test suite.
   When the real backend is wired up, bring it up first per the instructions in
   [CUA-41](https://github.com/your-org/cuap-project) before running the tests.

### Running the tests

```bash
# The test runner starts `next dev` automatically and runs all specs:
npm run test:e2e

# View the HTML report after a run:
npm run test:e2e:report
```

The `webServer` block in `playwright.config.ts` auto-starts `next dev` on port 3000
and waits up to 2 minutes for it to be ready. If a server is already running on port 3000
(`reuseExistingServer: true` in non-CI mode), Playwright will use it as-is.

### Full live-run sequence

```bash
# 1. (Optional) Start the backend — see CUA-41 for Docker startup command
#    docker compose -f docker-compose.yml up -d

# 2. Run the E2E suite (starts frontend automatically)
npm run test:e2e
```

### Test coverage

| Spec file | What it covers |
|---|---|
| `e2e/landing.spec.ts` | Page title, navbar, hero, features, how-it-works, anchor nav, footer |
| `e2e/waitlist.spec.ts` | Happy-path signup, duplicate idempotency, empty/invalid validation, loading state |
| `e2e/navigation.spec.ts` | `/privacy` and `/terms` pages, back-to-home links, footer navigation |

You can start editing the page by modifying `app/page.tsx`. The page auto-updates as you edit the file.

This project uses [`next/font`](https://nextjs.org/docs/app/building-your-application/optimizing/fonts) to automatically optimize and load [Geist](https://vercel.com/font), a new font family for Vercel.

## Learn More

To learn more about Next.js, take a look at the following resources:

- [Next.js Documentation](https://nextjs.org/docs) - learn about Next.js features and API.
- [Learn Next.js](https://nextjs.org/learn) - an interactive Next.js tutorial.

You can check out [the Next.js GitHub repository](https://github.com/vercel/next.js) - your feedback and contributions are welcome!

## Deploy on Vercel

The easiest way to deploy your Next.js app is to use the [Vercel Platform](https://vercel.com/new?utm_medium=default-template&filter=next.js&utm_source=create-next-app&utm_campaign=create-next-app-readme) from the creators of Next.js.

Check out our [Next.js deployment documentation](https://nextjs.org/docs/app/building-your-application/deploying) for more details.
