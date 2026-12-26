import { defineConfig } from "@playwright/test";

// Host + phones in one browser profile, talking over BroadcastChannel (`?t=local`): no network, no secrets.
const PORT = 3291;
export default defineConfig({
  testDir: "e2e",
  testMatch: /party\.spec\.ts/,
  timeout: 120_000,
  workers: 1,
  expect: { timeout: 15_000 },
  use: { baseURL: `http://localhost:${PORT}` },
  webServer: { command: `pnpm exec next dev -p ${PORT}`, url: `http://localhost:${PORT}`, reuseExistingServer: true, timeout: 180_000 },
});
