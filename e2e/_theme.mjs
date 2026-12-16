const { chromium } = await import(process.cwd() + "/node_modules/playwright/index.mjs");
const base = process.argv[2];
const b = await chromium.launch();
const p = await b.newPage({ viewport: { width: 1280, height: 900 }, colorScheme: "dark" });
const ls = async (t) => console.log(t, await p.evaluate(() => localStorage.getItem("bless-theme") + " " + localStorage.getItem("vitepress-theme-appearance") + " " + document.documentElement.dataset.theme));
await p.goto(base + "/"); await p.waitForTimeout(2000);
const nav = p.locator(".VPNavBar .nav-mood");
await nav.getByRole("button", { name: "Golden hour", exact: true }).click(); await p.waitForTimeout(400);
await nav.getByRole("button", { name: "Dark", exact: true }).click(); await p.waitForTimeout(400);
await p.locator(".VPNavBar .nav-palette").getByRole("button", { name: "Utaha" }).click();
await p.locator(".VPNavBar .nav-calm").click();
await p.locator(".hb__row a.bless-button").first().click(); await p.waitForURL("**/guide/install"); await p.waitForTimeout(1500); await ls("install");
await p.reload(); await p.waitForTimeout(2000); await ls("reload");
for (const r of ["/components/lollipop", "/components/button", "/components/data-view", "/components/action-sheet", "/components/glossary", "/components/tabs", "/components/seat-picker", "/components/cron-input", "/components/questionnaire", "/blocks/release"]) {
  await p.goto(base + r); await p.waitForTimeout(2000); await ls(r);
}
await b.close();
