import { defineConfig } from "@playwright/test";

const WEB = 3290;
export default defineConfig({
  testDir: "e2e",
  timeout: 90_000,
  workers: 1,
  expect: { timeout: 15_000 },
  use: { baseURL: `http://localhost:${WEB}` },
  webServer: [
    { command: "pnpm exec wrangler dev --port 8787 --var STATS_TOKEN:e2e", url: "http://localhost:8787", reuseExistingServer: true, timeout: 120_000 },
    { command: `pnpm exec next dev -p ${WEB}`, url: `http://localhost:${WEB}`, reuseExistingServer: true, timeout: 120_000 },
  ],
});
