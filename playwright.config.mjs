import { defineConfig } from "playwright/test";

export default defineConfig({
  testDir: "./e2e",
  testMatch: "sweep.spec.mjs",
  fullyParallel: true,
  workers: 2,
  timeout: 85_000, // Navigation and mount, including a fresh tab after a failed module load.
  retries: 1,
  failOnFlakyTests: true,
  webServer: process.env.E2E_BASE_URL
    ? undefined
    : {
        command: "pnpm docs:preview",
        url: "http://localhost:4173",
        reuseExistingServer: !process.env.CI,
      },
  forbidOnly: !!process.env.CI,
  reporter: process.env.CI ? [["dot"], ["github"]] : "dot",
  use: {
    baseURL: process.env.E2E_BASE_URL ?? "http://localhost:4173",
    // The local preview otherwise recompresses every asset for each isolated context.
    extraHTTPHeaders: { "Accept-Encoding": "identity" },
    viewport: { width: 1200, height: 900 },
    trace: "on-first-retry",
  },
  projects: ["chromium", "firefox", "webkit"].map((browserName) => ({
    name: browserName,
    use: { browserName },
  })),
});
