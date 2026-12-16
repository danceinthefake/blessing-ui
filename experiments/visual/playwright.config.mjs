import { defineConfig } from "playwright/test";

export default defineConfig({
  testMatch: "demos.spec.mjs",
  workers: 2,
  reporter: "list",
  snapshotPathTemplate: "{testDir}/.baseline/{projectName}/{arg}{ext}",
  outputDir: "./.results",
  expect: { toHaveScreenshot: { threshold: 0.1, maxDiffPixels: 4, timeout: 4000 } },
  use: {
    browserName: "chromium",
    baseURL: process.env.E2E_BASE_URL || "http://localhost:4295",
    viewport: { width: 1200, height: 900 },
    extraHTTPHeaders: { "Accept-Encoding": "identity" },
    reducedMotion: "reduce",
  },
  projects: ["light", "dark"].map((colorScheme) => ({ name: colorScheme, use: { colorScheme } })),
});
