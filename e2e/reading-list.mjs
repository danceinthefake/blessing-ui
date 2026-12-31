// Point this at a running copy of the extracted starter. See e2e/README.md.
import { chromium } from "playwright";
import { checkReadingMark } from "./reading-mark.mjs";

const browser = await chromium.launch();
try {
  const page = await browser.newPage({ hasTouch: true, reducedMotion: "reduce" });
  await page.goto(process.argv[2] ?? "http://localhost:5173");
  const footer = page.locator("main > footer");
  // The old labels split across rows at 355–371 px in English and 521 px in Indonesian.
  for (const width of [320, 355, 360, 371, 521, 820, 1366]) {
    await page.setViewportSize({ width, height: 800 });
    await checkReadingMark(page, footer.getByRole("button"), footer.getByRole("status"));
  }
  console.log("Reading mark and undo passed at all seven widths.");
} finally {
  await browser.close();
}
