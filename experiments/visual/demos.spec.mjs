import { test, expect } from "playwright/test";
import { ready } from "../../e2e/site.mjs";

for (const slug of ["button", "markdown-preview", "world-clock"]) {
  test(slug, async ({ page }) => {
    if (slug === "world-clock") await page.clock.setFixedTime(new Date("2026-01-15T06:30:00Z"));
    await page.addInitScript(() => localStorage.setItem("vitepress-theme-appearance", "auto"));
    await page.goto(`/components/${slug}`, { waitUntil: "domcontentloaded" });
    await ready(page);
    await page.evaluate(() => document.fonts.ready);
    const demo = page.locator(".demo__preview").first();
    await demo.scrollIntoViewIfNeeded();
    if (slug === "markdown-preview") {
      await demo.getByRole("button", { name: "Studio", exact: true }).click();
      await demo.getByRole("textbox").fill("# Field notes\n\nAn editable draft.");
    }
    await expect(demo).toHaveScreenshot(`${slug}.png`);
  });
}
