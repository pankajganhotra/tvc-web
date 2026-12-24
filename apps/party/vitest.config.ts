import { configDefaults, defineConfig } from "vitest/config";

// Playwright owns e2e/; vitest runs unit tests only.
export default defineConfig({ test: { exclude: [...configDefaults.exclude, "e2e/**"] } });
