import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { expect } from "playwright/test";
import { checkReadingMark } from "./reading-mark.mjs";
import { componentPages, contentPages, ready } from "./site.mjs";

const metadata = JSON.parse(readFileSync("apps/docs/.vitepress/meta.json", "utf8"));

export async function checkComponents(browser, base) {
  checkEditions();
  checkReference();
  await beforeHydration(browser, base);
  for (const id of [false, true]) {
    const url = base + (id ? "/id/components/" : "/components/");
    const page = await browser.newPage({
      viewport: { width: 320, height: 640 },
      hasTouch: true,
    });
    try {
      await page.addInitScript(() => {
        Object.defineProperty(navigator, "clipboard", {
          value: {
            writeText: async (text) => {
              window.copied = text;
            },
          },
        });
      });
      await page.goto(url + "button");
      await ready(page);
      await customize(page, id);
      await saveDraft(page, id);
      await catalog(page, url, id);
      await readPassages(page, id);
      await checkFeedback(page, url, id);
      await checkTouchTargets(page, url);
      await checkOpenControls(page, url);
      await checkChoices(page, url);
      await checkReferences(page, url);
      await checkCollections(page, url);
      await checkCards(page, url);
      await checkDates(page, url);
      await checkGrids(page, url);
      await checkMarks(page, url);
      await checkEditing(page, url);
      await checkPicking(page, url);
      await checkConfirming(page, url);
    } finally {
      await page.close();
    }
    await checkTravel(browser, url, id);
    await checkReveal(browser, url, id);
  }
  const page = await browser.newPage();
  try {
    await switchCatalogLanguage(page, base);
    await checkPress(page, base);
  } finally {
    await page.close();
  }
}

async function checkOpenControls(page, url) {
  const preview = page.locator(".demo__preview").first();
  const dialog = page.locator("dialog[open]").last();
  const trigger = preview.locator("button").first();
  async function open(slug) {
    await page.goto(url + slug);
    await ready(page);
    await trigger.press("Enter");
    await expect(dialog).toBeVisible();
  }
  async function dismiss() {
    await page.keyboard.press("Escape");
    await expect(dialog).toBeHidden();
    await expect(trigger).toBeFocused();
  }

  await open("action-sheet");
  await checkTarget(dialog.locator(".bless-actionsheet__item").first());
  await checkTarget(dialog.locator(".bless-actionsheet__cancel"));
  await dismiss();
  const grid = preview.locator("button").nth(1);
  await grid.press("Enter");
  await checkTarget(
    dialog.locator(".bless-actionsheet__list--grid button").first(),
  );
  await dialog.locator(".bless-actionsheet__cancel").tap();
  await expect(grid).toBeFocused();

  await open("cart-drawer");
  const line = dialog.locator(".bless-cart__line");
  const first = line.first();
  assert.ok(await first.evaluate((el) => parseFloat(getComputedStyle(el).paddingBlockStart) > 0));
  const more = first.locator(".bless-cart__qty button").last();
  const quantity = first.locator("input");
  const remove = dialog.locator(".bless-cart__remove");
  await checkTarget(more);
  await checkTarget(quantity);
  await checkTarget(remove.first());
  await more.tap({ position: { x: 41, y: 22 } });
  await expect(quantity).toHaveValue("2");
  await expect(line).toHaveCount(3);
  await remove.first().press("Enter");
  await expect(line).toHaveCount(2);
  await expect(first.locator(".bless-cart__name")).toBeFocused();
  await remove.last().press("Enter");
  await expect(first.locator(".bless-cart__name")).toBeFocused();
  await remove.first().press("Enter");
  await expect(dialog.locator(".bless-cart__empty")).toBeFocused();
  await dismiss();

  await open("command");
  const search = dialog.getByRole("combobox");
  await checkTarget(search);
  await checkTarget(dialog.getByRole("option").first());
  await search.press("ArrowDown");
  await expect(dialog.getByRole("option").nth(1)).toHaveAttribute(
    "aria-selected",
    "true",
  );
  await dismiss();
  const scoped = page.locator(".bless-command--inline").last();
  await scoped.locator("input").fill("@");
  const scope = scoped.locator(".bless-command__scope");
  await checkTarget(scope);
  await scope.tap();
  await expect(scope).toHaveCount(0);

  await open("report-dialog");
  const send = dialog.locator('button[type="submit"]');
  const reason = dialog.locator(".bless-report__reason").first();
  await checkTarget(reason);
  await send.press("Enter");
  await expect(reason.locator("input")).toBeFocused();
  await reason.tap({ position: { x: 60, y: 41 } });
  await expect(reason.locator("input")).toBeChecked();
  await send.press("Enter");
  await expect(dialog.locator(".bless-report__done")).toBeFocused();
  await dismiss();

  await page.goto(url + "loupe");
  await ready(page);
  const picture = preview.locator(".bless-loupe");
  await checkTarget(picture);
  for (const direction of ["Right", "Left"]) {
    for (let i = 0; i < 5; i++) await picture.press("Shift+Arrow" + direction);
    await expect(picture.locator(".bless-loupe__lens")).toBeVisible();
    assert.ok(await preview.evaluate((el) => el.scrollWidth <= el.clientWidth));
  }
  await picture.press("Escape");
  await expect(picture.locator(".bless-loupe__lens")).toBeHidden();
  await expect(picture).toBeFocused();
}

async function checkChoices(page, url) {
  const previews = page.locator(".demo__preview");
  const preview = previews.first();
  async function choice(slug, selector) {
    await page.goto(url + slug);
    await ready(page);
    const control = preview.locator(selector).first();
    await checkTarget(control);
    assert.ok(await preview.evaluate((el) => el.scrollWidth <= el.clientWidth), slug);
    return control;
  }

  const follow = await choice("follow-button", ".bless-follow__button");
  const initial = await follow.textContent();
  await follow.tap();
  await expect(follow).not.toHaveText(initial);
  await follow.press("Space");
  await expect(follow).toHaveText(initial);

  for (const [slug, selector] of [
    ["reactions", ".bless-reactions__chip"],
    ["rsvp", ".bless-rsvp__answer"],
    ["wishlist-button", ".bless-wish__button"],
  ]) {
    const button = await choice(slug, selector);
    await button.tap({ position: { x: 22, y: 40 } });
    await expect(button).toHaveAttribute("aria-pressed", "true");
    await button.press("Space");
    await expect(button).toHaveAttribute("aria-pressed", "false");
    if (slug === "reactions") await checkTarget(preview.locator(".bless-reactions__add"));
  }

  const toggle = await choice("toggle", ".bless-toggle");
  await toggle.tap();
  await expect(toggle).toHaveAttribute("aria-pressed", "true");
  await toggle.press("Space");
  await expect(toggle).toHaveAttribute("aria-pressed", "false");
  await expect(preview.locator(".bless-toggle").last()).toBeDisabled();
  const groups = previews.locator(".bless-toggle-group");
  const center = groups.first().locator("button").nth(1);
  await checkTarget(center);
  await center.tap();
  await expect(center).toHaveAttribute("aria-pressed", "true");
  await expect(groups.first().locator('[aria-pressed="true"]')).toHaveCount(1);
  await groups.last().locator("button").last().press("Space");
  await expect(groups.last().locator('[aria-pressed="true"]')).toHaveCount(3);

  const swap = await choice("swap", ".bless-swap");
  await swap.tap({ position: { x: 22, y: 40 } });
  await expect(swap.locator("input")).toBeChecked();
  await swap.locator("input").press("Space");
  await expect(swap.locator("input")).not.toBeChecked();
  await expect(preview.locator(".bless-swap input").last()).toBeDisabled();

  const shortcut = await choice("shortcut-recorder", ".bless-shortcut__btn");
  const binding = await shortcut.getAttribute("aria-label");
  await shortcut.tap();
  await expect(preview.locator(".bless-shortcut--rec")).toHaveCount(1);
  await shortcut.press("Escape");
  await expect(shortcut).toHaveAttribute("aria-label", binding);
  await expect(shortcut).toBeFocused();

  const star = await choice("rating", ".bless-rating__star");
  const stars = preview.locator("fieldset").first().getByRole("radio");
  await star.tap({ position: { x: 22, y: 40 } });
  await expect(stars.first()).toBeChecked();
  await stars.first().press("ArrowRight");
  await expect(stars.nth(1)).toBeChecked();
  await expect(stars.nth(1)).toBeFocused();
  await stars.nth(1).press("Space");
  await expect(preview.locator("fieldset").first().locator(":checked")).toHaveCount(0);
  await expect(preview.locator("fieldset").last().locator("input").first()).toBeDisabled();
  await expect(star.locator("span")).toHaveText("☆");
  await stars.nth(1).press("Space");
  await expect(stars.nth(1)).toBeChecked();
  await expect(star.locator("span")).toHaveText("★");
  await preview.locator("fieldset").first().locator("label").nth(1).tap();
  await expect(stars.nth(1)).not.toBeChecked();
  await expect(star.locator("span")).toHaveText("☆");

  await choice("thermostat", ".bless-thermo__mode span");
  const off = preview.locator('.bless-thermo__mode:has([value="off"])');
  await off.tap();
  const warmer = preview.locator(".bless-thermo__nudge button").last();
  await expect(warmer).toBeDisabled();
  await off.locator("input").press("ArrowLeft");
  await expect(warmer).toBeEnabled();

  const swatch = await choice("variant-picker", ".bless-variant__value.is-swatch");
  const sizes = preview.locator(".bless-variant__value:not(.is-swatch)");
  await checkTarget(sizes.nth(1));
  await sizes.nth(1).tap();
  await expect(sizes.nth(1).locator("input")).toBeChecked();
  await expect(swatch.locator("input")).toBeChecked();
  await expect(sizes.first().locator("input")).toBeDisabled();

  const theme = await choice("theme-toggle", ".bless-theme-toggle");
  const modes = preview.locator(".bless-toggle");
  const previous = await modes.evaluateAll((buttons) =>
    buttons.findIndex((button) => button.getAttribute("aria-pressed") === "true"),
  );
  assert.ok(previous >= 0, "the theme group shows the current setting");
  await checkTarget(modes.last());
  const dark = previous !== (await modes.count()) - 1;
  await (dark ? modes.last() : modes.first()).tap();
  await expect(theme).toHaveAttribute("aria-pressed", String(dark));
  await modes.nth(previous).press("Space");
  await expect(modes.nth(previous)).toHaveAttribute("aria-pressed", "true");
}

async function checkReferences(page, url) {
  const preview = page.locator(".demo__preview").first();
  await openReference(page, url, "link");
  const link = preview.locator(".bless-link").first();
  await expect(link).toHaveCSS("text-decoration-line", "underline");
  await link.focus();
  await page.keyboard.press("Tab");
  await expect(preview.locator(".bless-link").nth(1)).toBeFocused();

  await openReference(page, url, "footnotes");
  const mark = preview.locator(".bless-fnref a").nth(1);
  const note = preview.locator(".bless-footnotes__note").nth(1);
  const back = note.locator("a");
  await checkTarget(back);
  await mark.press("Enter");
  await expect(note).toBeFocused();
  await page.keyboard.press("Tab");
  await expect(back).toBeFocused();
  await page.keyboard.press("Enter");
  await expect(mark).toBeFocused();

  await openReference(page, url, "sources");
  const source = preview.locator(".bless-sources__item").first();
  await checkDestination(source);
  await preview.locator(".bless-source-mark").first().press("Enter");
  await expect(source).toBeFocused();
  await page.keyboard.press("Tab");
  await expect(source.locator("a")).toBeFocused();

  await openReference(page, url, "article-header");
  await checkTarget(preview.locator(".bless-article__topic a"));
  await checkTarget(preview.locator(".bless-article__author a"));

  await openReference(page, url, "knowledge-article");
  const jump = preview.locator(".bless-toc__link").nth(1);
  await checkTarget(jump);
  await jump.press("Enter");
  await expect(preview.locator(".bless-kb__heading").nth(1)).toBeFocused();
  const vote = preview.locator(".bless-kb__ask button").last();
  await checkTarget(vote);
  await vote.press("Space");
  await expect(preview.locator(".bless-kb__ask [role=status]")).toBeFocused();
  await page.keyboard.press("Tab");
  const related = preview.locator(".bless-kb__related a").first();
  await expect(related).toBeFocused();
  await checkTarget(related);
}

async function checkCollections(page, url) {
  const preview = await openReference(page, url, "activity-feed");
  const entry = preview.locator("a.bless-activity__target").first();
  await expect(entry).toHaveCSS("text-decoration-line", "underline");
  await entry.focus();
  await page.keyboard.press("Tab");
  await expect(preview.locator("a.bless-activity__target").nth(1)).toBeFocused();

  await openReference(page, url, "application-status");
  await checkTarget(preview.locator(".bless-appstatus__action a"));

  await openReference(page, url, "az-index");
  const index = preview.locator(".bless-az__bar");
  const letter = index.locator("a").last();
  await checkTarget(letter);
  await letter.press("Enter");
  const group = preview.locator(".bless-az__group:target");
  await expect(group).toBeFocused();
  await expect.poll(() => group.evaluate((el) => {
    const bar = el.parentElement.querySelector(".bless-az__bar");
    return el.getBoundingClientRect().top >= bar.getBoundingClientRect().bottom;
  })).toBe(true);
  await page.keyboard.press("Tab");
  const first = group.locator("a").first();
  await expect(first).toBeFocused();
  await checkTarget(first);
  await expect(first).toBeInViewport({ ratio: 1 });

  await openReference(page, url, "chapter-list");
  const chapters = preview.locator(".bless-chapters__item");
  await checkTarget(chapters.first());
  await chapters.first().tap();
  await expect(chapters.first()).toHaveAttribute("aria-current", "true");
  await chapters.last().press("Enter");
  await expect(chapters.last()).toHaveAttribute("aria-current", "true");
  await expect(preview.locator(".bless-chapters__item[aria-current=true]")).toHaveCount(1);

  for (const slug of ["forum-topics", "trend-list"]) {
    await openReference(page, url, slug);
    await checkDestination(preview.locator("li:has(a)").first());
  }

  await openReference(page, url, "search-result");
  await checkTarget(preview.locator(".bless-result__title a").first());

  await openReference(page, url, "tag-cloud");
  const tags = preview.locator(".bless-cloud__tag");
  for (const tag of await tags.all()) await checkTarget(tag);
  const tag = tags.filter({ hasText: /^rtl$/ });
  await tag.press("Enter");
  await expect(preview.locator("small")).toContainText("rtl");
}

async function checkCards(page, url) {
  const preview = await openReference(page, url, "group-card");
  const groups = preview.locator(".bless-group");
  for (const group of await groups.all()) {
    const name = group.locator("a");
    const join = group.locator("button");
    await checkTarget(name);
    await checkTarget(join);
    const label = await join.innerText();
    await join.tap();
    await expect.poll(() => join.innerText()).not.toBe(label);
    assert.ok(await group.evaluate((el) => el.scrollWidth <= el.clientWidth));
    await join.press("Space");
    assert.equal(await join.innerText(), label);
  }

  await openReference(page, url, "product-card");
  const product = preview.locator(".bless-product").first();
  const add = product.locator("button");
  await checkTarget(product.locator("a"));
  await checkTarget(add);
  await expect(preview.locator(".bless-product button").last()).toBeDisabled();
  await add.tap();
  await expect(preview.locator("p").last()).toContainText("mic");
  assert.equal(new URL(page.url()).hash, "");

  await openReference(page, url, "profile-card");
  await checkTarget(preview.locator(".bless-profile__name a"));
  const follow = preview.locator("button[aria-pressed]");
  await checkTarget(follow);
  await follow.press("Space");
  await expect(follow).toHaveAttribute("aria-pressed", "true");
  await preview.locator(".bless-profile__actions button").first().tap();
  await expect(follow).toHaveAttribute("aria-pressed", "true");

  await openReference(page, url, "paywall");
  const plans = preview.locator(".bless-paywall__plan");
  const heights = () => plans.evaluateAll((rows) => rows.map((row) => row.offsetHeight));
  const before = await heights();
  await checkTarget(plans.first());
  await checkTarget(preview.locator(".bless-paywall__signin"));
  await plans.first().tap({ position: { x: 3, y: 10 } });
  const month = plans.first().locator("input");
  await expect(month).toBeChecked();
  assert.deepEqual(await heights(), before);
  await month.press("ArrowDown");
  await expect(plans.last().locator("input")).toBeChecked();
  await preview.locator("button").press("Enter");
  await expect(preview.locator(".bless-paywall + p")).toContainText("year");

  await openReference(page, url, "newsletter-signup");
  const email = preview.locator("input");
  const submit = preview.locator("button[type=submit]");
  await checkTarget(email);
  await checkTarget(submit);
  await expect(preview.locator(".bless-newsletter__privacy a")).toHaveCSS(
    "text-decoration-line",
    "underline",
  );
  await submit.press("Enter");
  await expect(email).toBeFocused();
  await expect(email).toHaveAttribute("aria-invalid", "true");
  await email.fill("reader@example.com");
  await submit.press("Enter");
  await expect(submit).toHaveAttribute("aria-busy", "true");
  await expect(preview.locator("[role=alert]")).toBeVisible();
  await expect(email).toBeFocused();
  await email.fill("reader@example.org");
  await email.press("Enter");
  const confirmation = preview.locator(".bless-newsletter__done");
  await expect(confirmation).toBeFocused();

  // A later response should leave the reader at the code disclosure.
  await preview.locator("button").press("Enter");
  await email.fill("reader@example.org");
  await email.press("Enter");
  const code = page.locator(".demo__toggle").first();
  await code.focus();
  await expect(confirmation).toBeVisible();
  await expect(code).toBeFocused();
}

async function checkDates(page, url) {
  const calendars = await openReference(page, url, "calendar");
  const month = calendars.locator(".bless-calendar").first();
  await checkTarget(month.locator(".bless-calendar__nav").first());
  await month.locator('[id$="2019-09-09"]').press("Enter");
  await expect(month.locator('[aria-selected="true"]')).toHaveText("25");
  await month.locator('[id$="2019-09-30"]').press("ArrowRight");
  await expect(month.locator('[id$="2019-10-01"]')).toBeFocused();
  await page.keyboard.press("Enter");
  await expect(calendars.locator("small").first()).toHaveText("2019-10-01");

  const presets = await openReference(page, url, "preset-range");
  const today = presets.locator(".bless-presetrange__preset").first();
  await checkTarget(today);
  await today.tap();
  await expect(today).toHaveAttribute("aria-pressed", "true");
  await expect(presets.locator('[aria-selected="true"]')).toHaveText("16");

  const range = await openReference(page, url, "range-calendar");
  await range.locator('[data-day="2026-10-30"]').press("Shift+ArrowRight");
  await expect(range.locator('[data-day="2026-10-31"]')).toBeFocused();
  await expect(range.locator('[aria-selected="true"]')).toHaveCount(6);
  const clear = range.locator(".bless-rangecal__foot button");
  await checkTarget(clear);
  await clear.tap();
  await expect(range.locator('[aria-selected="true"]')).toHaveCount(0);

  const events = await openReference(page, url, "event-calendar");
  const more = events.locator(".bless-evcal__more");
  await checkTarget(more);
  await more.press("Enter");
  await expect(more).toHaveAttribute("aria-expanded", "true");
  await page.keyboard.press("Shift+Tab");
  const event = events.locator(".bless-evcal__event:focus");
  await checkTarget(event);
  assert.ok(await event.evaluate((el) => el.scrollWidth <= el.clientWidth));
  await event.press("Enter");
  await expect(events).toContainText("2026-11-10");
  await more.tap();
  await expect(more).toHaveAttribute("aria-expanded", "false");
}

async function checkGrids(page, url) {
  const free = await openReference(page, url, "availability-grid");
  const friday = free.locator('[data-cell="4,0"]');
  await checkTarget(friday);
  await free.locator('[data-cell="0,0"]').press("End");
  await expect(friday).toBeFocused();
  await page.keyboard.press("Space");
  await page.keyboard.press("Home");
  await expect(friday).toHaveAttribute("aria-selected", "true");

  const habits = await openReference(page, url, "habit-tracker");
  const day = habits.locator(".bless-check-target").last();
  await checkTarget(day);
  const mark = day.locator("input");
  const done = await mark.isChecked();
  await day.tap({ position: { x: 2, y: 22 } });
  await expect(mark).toBeChecked({ checked: !done });

  const rooms = await openReference(page, url, "room-booking");
  const slot = rooms.locator(".bless-rooms__free button").last();
  await checkTarget(slot);
  await slot.tap();
  await expect(slot).toHaveAttribute("aria-pressed", "true");
  await checkTarget(rooms.locator(".bless-rooms__book"));

  const sheet = await openReference(page, url, "spreadsheet");
  const row = sheet.locator("tbody tr").first().getByRole("gridcell");
  await checkTarget(row.first());
  await row.first().press("End");
  await expect(row.last()).toBeFocused();
  await page.keyboard.press("F2");
  await sheet.locator("input").fill("42");
  await page.keyboard.press("Enter");
  await page.keyboard.press("Home");
  await expect(row.last()).toHaveText("42");

  const chart = await openReference(page, url, "gantt");
  const label = chart.locator(".bless-gantt__label").last();
  const task = chart.locator(".bless-gantt__bar").last();
  await checkTarget(label);
  await label.tap();
  await expect(task).toHaveAttribute("aria-pressed", "true");
  await task.press("Home");
  await page.keyboard.press("End");
  await expect(task).toBeFocused();
  await expect(task).toBeInViewport();
  assert.ok(
    (await task.boundingBox()).x >=
      (await label.boundingBox()).x + (await label.boundingBox()).width,
  );

  const schedule = await openReference(page, url, "scheduler");
  await schedule.locator('[data-event="e1"]').press("Tab");
  const review = schedule.locator('[data-event="e2"]');
  await expect(review).toBeFocused();
  const name = await review.getAttribute("aria-label");
  await page.keyboard.press("ArrowRight");
  await expect(review).toBeFocused();
  await expect(review).not.toHaveAttribute("aria-label", name);
  await expect(review).toHaveAttribute("aria-pressed", "true");
  await page.keyboard.press("Enter");
  const editor = schedule.locator(".bless-sched__input");
  await checkTarget(editor);
  await expect(editor).toBeFocused();
}

async function checkMarks(page, url) {
  const annotations = await openReference(page, url, "annotator");
  const item = annotations.locator(".bless-annot__item").last();
  await checkTarget(item);
  await item.tap();
  const mark = annotations.locator('.bless-annot__mark[aria-pressed="true"]');
  await expect(mark).toBeFocused();
  await mark.press("ArrowLeft");
  await mark.press("Enter");
  const input = annotations.locator(".bless-annot__input");
  await checkTarget(input);
  await expect(input).toBeFocused();
  await input.fill("Updated");
  await expect(item).toContainText("Updated");

  const spots = await openReference(page, url, "hotspots");
  const spot = spots.locator(".bless-hotspots__pin").nth(1);
  await checkTarget(spot);
  await spot.tap({ position: { x: 3, y: 22 } });
  await expect(spot).toHaveClass(/pin--on/);
  await page.keyboard.press("Escape");
  await expect(spot).not.toHaveClass(/pin--on/);

  const map = await openReference(page, url, "map-pins");
  const places = map.locator("select");
  await checkTarget(places);
  await places.selectOption({ index: 3 });
  const pin = map.locator(".bless-map__pin").nth(2);
  const zoom = map.locator(".bless-map__zoom button").first();
  await checkTarget(zoom);
  await zoom.tap();
  await expect(pin).toHaveAttribute("aria-pressed", "true");
  await expect(pin).toBeInViewport();
  await pin.press("Tab");
  const next = map.locator(".bless-map__pin").nth(3);
  await expect(next).toBeFocused();
  await expect(next).toBeInViewport();
  await page.keyboard.press("Enter");
  await expect(next).toHaveAttribute("aria-pressed", "true");
  await expect(pin).toHaveAttribute("aria-pressed", "false");

  const heatmap = await openReference(page, url, "heatmap-calendar");
  const date = heatmap.locator('input[type="date"]');
  const days = heatmap.locator("[data-date]");
  await checkTarget(date);
  await date.fill(await days.first().getAttribute("data-date"));
  await expect(days.first()).toHaveAttribute("aria-pressed", "true");
  await expect(days.first()).toBeInViewport();
  await days.first().press("End");
  await expect(days.last()).toBeFocused();
  await expect(days.first()).toHaveAttribute("aria-pressed", "true");
  await page.keyboard.press("Enter");
  await expect(date).toHaveValue(await days.last().getAttribute("data-date"));

  const status = await openReference(page, url, "uptime-bar");
  const bar = status.locator(".bless-uptime");
  const periods = bar.locator(".bless-uptime__seg");
  await checkTarget(bar);
  await bar.tap({ position: { x: 1, y: 12 } });
  await expect(periods.first()).toBeFocused();
  await page.keyboard.press("End");
  await expect(periods.last()).toBeFocused();
  await expect(bar.locator(".bless-uptime__tip")).toHaveText(
    await periods.last().getAttribute("aria-label"),
  );
  const { x, y, width } = await bar.boundingBox();
  await page.mouse.move(x + width - 2, y + 10);
  await page.mouse.down();
  await page.mouse.move(x + 1, y + 10, { steps: 4 });
  await page.mouse.up();
  await expect(periods.first()).toBeFocused();
}

async function checkEditing(page, url) {
  for (const slug of ["currency-converter", "measure-converter", "unit-converter"]) {
    const preview = await openReference(page, url, slug);
    const amount = preview.locator("input");
    await checkTarget(amount);
    await amount.tap({ position: { x: 3, y: 22 } });
    await expect(amount).toBeFocused();
    const result = preview.locator("output");
    const before = await result.textContent();
    await amount.fill("12");
    await expect(result).not.toHaveText(before);
    const units = preview.locator("select");
    const from = await units.first().inputValue();
    const to = await units.last().inputValue();
    const swap = preview.locator('button[class$="__swap"]');
    await checkTarget(swap);
    await swap.press("Enter");
    await expect(units.first()).toHaveValue(to);
    await expect(units.last()).toHaveValue(from);
  }

  const numbers = await openReference(page, url, "input-number");
  const quantity = numbers.locator(".bless-number__control").first();
  await checkTarget(quantity);
  await quantity.press("End");
  await expect(quantity).toHaveAttribute("aria-valuenow", "9");
  await numbers.locator(".bless-number__btn").first().tap();
  await expect(quantity).toHaveAttribute("aria-valuenow", "8");

  const codes = await openReference(page, url, "input-otp");
  const digits = codes.locator(".bless-otp").first().locator("input");
  await digits.first().fill("12345");
  await expect(digits.last()).toBeFocused();
  await digits.last().press("Backspace");
  await expect(digits.nth(4)).toBeFocused();
  await page.keyboard.type("56");
  await expect(codes.locator("small")).toContainText("123456");

  const tags = await openReference(page, url, "input-tags");
  const entry = tags.locator(".bless-tags__input");
  await checkTarget(entry);
  await entry.fill("chapter");
  await entry.press("Enter");
  await expect(tags.locator("small")).toContainText("chapter");
  await tags.locator(".bless-chip__remove").last().tap();
  await expect(tags.locator("small")).not.toContainText("chapter");

  const inline = await openReference(page, url, "inplace");
  const title = inline.locator(".bless-inplace__display");
  await title.press("Enter");
  await expect(inline.locator("input")).toBeFocused();
  await checkTarget(inline.locator(".bless-inplace__close"));
  await inline.locator("input").fill("Chapter 2");
  await page.keyboard.press("Enter");
  await expect(title).toBeFocused();
  await expect(title).toHaveText("Chapter 2");

  const formula = await openReference(page, url, "formula");
  const expression = formula.locator("input");
  await expression.fill("pric * qty");
  await expect(expression).toHaveAttribute("aria-invalid", "true");
  const fix = formula.locator(".bless-formula__fix");
  await checkTarget(fix);
  await fix.press("Enter");
  await expect(expression).toHaveValue("price * qty");
  await expect(formula.locator(".bless-formula__value")).toContainText("50");

  const floating = await openReference(page, url, "float-label");
  const name = floating.locator("input").first();
  await name.tap({ position: { x: 2, y: 22 } });
  await expect(name).toBeFocused();
  await name.fill("Ana");
  await name.press("Tab");
  await expect(name).toHaveValue("Ana");

  const context = await openReference(page, url, "context-chips");
  await context.locator(".bless-ctxchips__add").tap();
  await expect(context).toContainText(/(notes|catatan)-5\.md/);
  await context.locator(".bless-chip__remove").last().tap();
  await expect(context).not.toContainText(/(notes|catatan)-5\.md/);

  const prompt = await openReference(page, url, "prompt-input");
  const draft = prompt.locator("textarea");
  await checkTarget(draft);
  await draft.fill("Next chapter");
  await draft.press("Enter");
  await expect(prompt).toContainText("Next chapter");
  await expect(draft).toHaveValue("");

  const terminal = await openReference(page, url, "terminal");
  const command = terminal.locator("input");
  await checkTarget(command);
  await command.fill("echo chapter");
  await command.press("Enter");
  await expect(terminal.locator(".bless-term__line").last()).toHaveText("chapter");
  await command.press("ArrowUp");
  await expect(command).toHaveValue("echo chapter");
}

async function checkPicking(page, url) {
  const color = await openReference(page, url, "color-picker");
  await checkTarget(color.locator(".bless-color__well").first());
  await color.locator('input[type="color"]').first().fill("#123456");
  await expect(color.locator("output")).toHaveText("#123456");

  const contrast = await openReference(page, url, "contrast-checker");
  const hex = contrast.locator(".bless-contrast__hex");
  await hex.first().fill("#zz");
  await expect(contrast.locator(".bless-contrast__invalid")).toBeVisible();
  await hex.first().fill("#123456");
  await contrast.locator(".bless-contrast__swap").press("Enter");
  await expect(hex.last()).toHaveValue("#123456");
  await expect(contrast.locator(".bless-contrast__invalid")).toHaveCount(0);

  const combo = await openReference(page, url, "combobox");
  const single = combo.locator("#d-one");
  await single.fill("加藤");
  await single.press("Enter");
  await expect(combo.locator("small").first()).toContainText("megumi");
  const remove = combo.locator(".bless-combobox__chip-x").first();
  await checkTarget(remove);
  await remove.tap();
  await expect(combo.locator("#d-many")).toBeFocused();
  await expect(combo.locator("small").last()).not.toContainText("megumi");

  const contacts = await openReference(page, url, "contact-picker");
  await contacts.locator('input[type="search"]').fill("Budi");
  await contacts.locator(".bless-contacts__row").first().tap();
  await expect(contacts.locator(".bless-contacts__chosen")).toContainText("Budi");

  const dates = await openReference(page, url, "date-picker");
  const native = dates.locator('input[type="date"]').first();
  await checkTarget(native);
  await native.fill("2026-11-15");
  await expect(dates.locator("small")).toHaveText("2026-11-15");
  await native.fill("");
  await expect(dates.locator("small")).toBeEmpty();
  const range = dates.locator(".bless-datepicker__trigger").first();
  await range.press("Enter");
  await expect(range).toHaveAttribute("aria-expanded", "true");
  await page.keyboard.press("Escape");
  await expect(range).toBeFocused();

  const schedule = await openReference(page, url, "date-time-picker");
  await schedule.locator('input[type="time"]').fill("20:00");
  await expect(schedule.locator("code")).toHaveText("2026-11-14T20:00");
  const time = await openReference(page, url, "time-picker");
  await time.locator("#d-t").fill("21:30");
  await expect(time.locator("small")).toHaveText("21:30");

  const zones = await openReference(page, url, "timezone-picker");
  const zone = zones.locator("#d-tz");
  await zone.fill("Tokyo");
  await zone.press("Enter");
  await expect(zones.locator("small")).toContainText("Asia/Tokyo");

  const language = await openReference(page, url, "language-switcher");
  await language.locator("select").selectOption("id");
  await expect(language.locator("p")).toContainText("id");

  const lists = await openReference(page, url, "pick-list");
  const boxes = lists.getByRole("listbox");
  const first = boxes.first().getByRole("option").first();
  await checkTarget(first);
  await first.tap();
  await lists.getByRole("button").first().press("Enter");
  await expect(boxes.last()).toBeFocused();
  await expect(boxes.last()).toContainText("加藤恵");
}

async function checkConfirming(page, url) {
  const grades = await openReference(page, url, "gradebook");
  const scores = grades.locator("tbody tr").first().locator("input");
  const score = scores.first();
  await checkTarget(score);
  await scores.last().focus();
  for (let i = (await scores.count()) - 1; i > 0; i--) await page.keyboard.press("Shift+Tab");
  await expect(score).toBeFocused();
  const name = await grades.locator("tbody th").first().boundingBox();
  assert.ok(name.width >= 96, "Leave room to read the student name");
  assert.ok((await score.boundingBox()).x >= name.x + name.width);
  const average = grades.locator("tbody .bless-grades__avg").first();
  const initial = await average.textContent();
  await score.fill("0");
  await score.press("Tab");
  await expect(average).not.toHaveText(initial);

  const repeat = await openReference(page, url, "recurrence-picker");
  const monday = repeat.locator(".bless-repeat__day").first();
  await monday.press("Space");
  await expect(monday).toHaveAttribute("aria-pressed", "false");
  await expect(repeat.locator("code")).toContainText("BYDAY=TH");

  const quiz = await openReference(page, url, "quiz");
  for (const answer of [1, 0, 1]) {
    await quiz.locator(".bless-quiz__choice").nth(answer).tap();
    await quiz.getByRole("button").press("Enter");
    await expect(quiz.locator(".bless-quiz__choice.is-right")).toHaveCount(1);
    await quiz.getByRole("button").press("Enter");
  }
  await expect(quiz.locator(".bless-quiz__score")).toBeFocused();
  await quiz.getByRole("button").press("Enter");
  await expect(quiz.locator(".bless-quiz__question .bless-quiz__focus")).toBeFocused();
  await expect(quiz.getByRole("button")).toBeDisabled();

  const times = await openReference(page, url, "slot-picker");
  const slots = times.getByRole("radio");
  await slots.first().press("Space");
  await expect(slots.nth(1)).toBeDisabled();
  await slots.first().press("ArrowRight");
  await expect(slots.nth(2)).toBeChecked();
  await expect(times).toContainText("10:00");

  const stock = await openReference(page, url, "stock-levels");
  const filter = stock.getByRole("checkbox");
  const rows = stock.locator("tbody tr");
  const all = await rows.count();
  await filter.press("Space");
  assert.ok((await rows.count()) < all);
  await filter.press("Space");
  await expect(rows).toHaveCount(all);

  const rule = await openReference(page, url, "rule-builder");
  const actions = rule.locator("fieldset").last();
  const add = actions.locator(".bless-rule__add");
  await add.press("Enter");
  const action = actions.locator("select").last();
  await expect(action).toBeFocused();
  await action.selectOption("lock");
  await rule.locator('button[type="submit"]').tap();
  await expect(rule.locator("pre")).toContainText('"lock"');
  await actions.locator(".bless-rule__x").last().press("Enter");
  await expect(add).toBeFocused();
  await rule.locator('button[type="submit"]').tap();
  await expect(rule.locator("pre")).not.toContainText('"lock"');

  const request = await openReference(page, url, "return-request");
  const submit = request.locator('button[type="submit"]');
  await submit.tap();
  const reason = request.locator("select.bless-return__input");
  await expect(reason).toHaveAttribute("aria-invalid", "true");
  await request.locator(".bless-return__check").nth(1).tap();
  const quantity = request.locator(".bless-return__qty");
  await checkTarget(quantity);
  await quantity.selectOption("2");
  await reason.selectOption({ index: 1 });
  await submit.tap();
  await expect(request.locator("pre")).toContainText('"quantity": 2');
  assert.ok(await request.evaluate((el) => el.scrollWidth <= el.clientWidth));
}

// Reveal and dismiss: full targets when closed and open, and the focus stays on a visible control.
export async function checkReveal(browser, url, id) {
  for (const [width, hasTouch] of [
    [320, true],
    [1366, false],
  ]) {
    const min = hasTouch ? 44 : 32;
    for (const reducedMotion of ["reduce", "no-preference"]) {
      const page = await browser.newPage({ viewport: { width, height: 720 }, hasTouch, reducedMotion });
      try {
        if (reducedMotion === "reduce") {
          await checkFolding(page, url, id, min);
          await checkRecords(page, url, id, min);
        } else await checkMotion(page, url, id, min);
      } finally {
        await page.close();
      }
    }
  }
}

// Text that folds: each toggle keeps a full target and the focus, open or closed.
async function checkFolding(page, url, id, min) {
  const toggles = async (control) => {
    for (const expanded of ["true", "false"]) {
      await control.press("Enter");
      await expect(control).toHaveAttribute("aria-expanded", expanded);
      await expect(control).toBeFocused();
      // open text can push its control down, a fold must bring it back
      if (expanded === "false") await expect(control).toBeInViewport();
      await checkTarget(control, min);
    }
  };

  const bubbles = await openReference(page, url, "bubble");
  const more = bubbles.locator(".bless-bubble__more");
  await checkTarget(more, min);
  await expect(more).toHaveText(id ? "Tampilkan lebih banyak" : "Show more");
  await toggles(more);
  const reactions = bubbles.locator(".bless-bubble__reaction");
  await checkTarget(reactions.last(), min);
  await expect(reactions.first()).toHaveCSS("text-decoration-line", "underline");

  const mail = await openReference(page, url, "email-view");
  const details = mail.locator(".bless-email__more");
  await expect(details).toHaveAttribute("aria-label", id ? "Tampilkan alamat" : "Show the addresses");
  await checkTarget(details, min);
  await details.press("Enter");
  await expect(mail.locator(".bless-email__to")).toContainText("budi@homestudio.example");
  await checkReach(details, min);
  await details.press("Enter");
  await expect(details).toBeFocused();

  const faq = await openReference(page, url, "faq-search");
  const questions = faq.locator(".bless-faq__question");
  await checkTarget(questions.first(), min);
  await questions.last().press("Enter");
  await expect(faq.locator(".bless-faq__item").last()).toHaveAttribute("open", "");
  await expect(questions.last()).toBeFocused();
  await faq.locator("input").fill(id ? "transkrip" : "transcript");
  await expect(faq.locator(".bless-faq__count")).toContainText(id ? "1 dari 6" : "1 of 6");
  await checkTarget(questions.first(), min);

  const fields = await openReference(page, url, "fieldset");
  await toggles(fields.locator(".bless-fieldset__toggle"));

  const long = await openReference(page, url, "read-more");
  const read = long.locator(".bless-readmore__toggle");
  await expect(read).toHaveText(id ? "Baca selengkapnya" : "Read more");
  await toggles(read);

  const thought = await openReference(page, url, "reasoning");
  const head = thought.locator(".bless-reasoning__head").last();
  await checkTarget(head, min);
  await head.press("Enter");
  await expect(head.locator("xpath=..")).toHaveAttribute("open", "");
  await expect(head).toBeFocused();
}

// Records that open a row: full targets, whole names and a marker that does not need color.
async function checkRecords(page, url, id, min) {
  const marker = (summary) => summary.evaluate((el) => getComputedStyle(el, "::after").borderBottomStyle);
  const whole = (parts) =>
    parts.evaluateAll((all) => all.every((el) => el.scrollWidth <= el.clientWidth + 1));
  const open = async (summary) => {
    await checkTarget(summary, min);
    assert.equal(await marker(summary), "solid");
    await summary.press("Enter");
    await expect(summary.locator("xpath=..")).toHaveAttribute("open", "");
    await expect(summary).toBeFocused();
    await checkTarget(summary, min);
  };
  // forced colors drop backgrounds, so a bar or a dot must take a system color
  const paint = async (part) => {
    await page.emulateMedia({ forcedColors: "active", reducedMotion: "reduce" });
    const color = await part.evaluate((el) => getComputedStyle(el).backgroundColor);
    await page.emulateMedia({ forcedColors: "none", reducedMotion: "reduce" });
    assert.ok(!["rgba(0, 0, 0, 0)", "transparent"].includes(color), part + " shows in forced colors");
  };

  const reviews = await openReference(page, url, "review-summary");
  const rows = reviews.locator("button.bless-reviews__row");
  for (const row of [rows.first(), rows.last()]) {
    await checkTarget(row, min);
    await row.press("Enter");
    await expect(row).toHaveAttribute("aria-pressed", "true");
    await expect(row).toBeFocused();
  }
  await paint(reviews.locator(".bless-reviews__bar span").first());
  await expect(rows.first()).toHaveAttribute("aria-pressed", "false");

  const trace = await openReference(page, url, "run-trace");
  assert.ok(await whole(trace.locator(".bless-trace__name")), "whole step names");
  await open(trace.locator(".bless-trace__sum").first());
  await paint(trace.locator(".bless-trace__lane span").first());
  await paint(trace.locator(".is-error .bless-trace__lane span"));
  // one time scale: every lane starts at the same place and has the same length
  for (const size of ["", "14rem", "17rem", "20rem", "24rem", "30rem"]) {
    const lanes = await trace.locator(".bless-trace").first().evaluate((el, width) => {
      el.style.inlineSize = width;
      return [...el.querySelectorAll(".bless-trace__lane")].map((lane) => {
        const box = lane.getBoundingClientRect();
        return `${Math.round(box.left)} ${Math.round(box.width)}`;
      });
    }, size);
    assert.equal(new Set(lanes).size, 1, `one time scale at ${size || "full width"}: ${lanes}`);
  }

  const parcel = await openReference(page, url, "shipment-tracker");
  await open(parcel.locator(".bless-ship__history summary"));
  await checkTarget(parcel.locator(".bless-ship__tracking a"), min);

  const calls = await openReference(page, url, "tool-call");
  assert.ok(await whole(calls.locator(".bless-toolcall__summary")), "whole tool summaries");
  await open(calls.locator(".bless-toolcall__head").first());

  const hooks = await openReference(page, url, "webhook-log");
  assert.ok(await whole(hooks.locator(".bless-hooks__event, .bless-hooks__list")), "no clipped event");
  await open(hooks.locator(".bless-hooks__head").first());
  await paint(hooks.locator(".bless-hooks__dot").first());
  const retry = hooks.locator(".bless-hooks__retry").first();
  const row = hooks.locator(".bless-hooks__item").nth(1);
  await expect(retry).toContainText(id ? "Kirim ulang" : "Send again");
  await checkTarget(retry, min);
  // the demo delivers on the second try, which removes the button under the focus
  await retry.press("Enter");
  await expect(row).toHaveClass(/is-ok/);
  await expect(row.locator("summary")).toBeFocused();
}

// Moving and covering content: a way to stop it, and a way out that returns the focus.
async function checkMotion(page, url, id, min) {
  const state = (track) => track.evaluate((el) => getComputedStyle(el).animationPlayState);
  const names = id ? ["Jeda", "Putar"] : ["Pause", "Play"];

  for (const slug of ["marquee", "price-ticker"]) {
    const preview = await openReference(page, url, slug);
    const line = preview.locator(".bless-marquee").first();
    const button = line.locator(".bless-marquee__btn");
    const track = line.locator(".bless-marquee__track");
    await checkTarget(button, min);
    await expect(button).toHaveText(names[0]);
    await button.press("Enter");
    await expect(button).toHaveText(names[1]);
    await expect.poll(() => state(track)).toBe("paused");
    // Play starts the line while the button keeps the focus
    await button.press("Enter");
    await expect(button).toBeFocused();
    await expect.poll(() => state(track)).toBe("running");
    assert.equal(await button.getAttribute("aria-pressed"), null);
    if (slug === "marquee") {
      const linked = preview.locator(".bless-marquee").nth(1);
      const link = linked.locator(".bless-marquee__run:first-child a").last();
      await checkTarget(link, min);
      await link.focus();
      await page.keyboard.press("Shift+Tab");
      await expect(linked.locator("a:focus")).toBeInViewport({ ratio: 0.99 });
      await page.keyboard.press("Tab");
      await expect(link).toBeFocused();
      await expect(link).toBeInViewport({ ratio: 0.99 });
    }
    // reduced motion: every item at once, and no button. Its focus moves to the group.
    await button.focus();
    await page.emulateMedia({ reducedMotion: "reduce" });
    await expect(button).toBeHidden();
    await expect(line).toBeFocused();
    assert.ok(
      await line.locator(".bless-marquee__run").first().evaluate((run) => {
        const box = run.parentElement.parentElement.getBoundingClientRect();
        return [...run.children].every((item) => item.getBoundingClientRect().right <= box.right + 1);
      }),
      "no item is cut off without motion",
    );
    await page.emulateMedia({ reducedMotion: "no-preference" });
  }

  // a part with its own direction keeps it inside a page with the other one
  const uptime = await openReference(page, url, "uptime-bar");
  for (const [outer, inner] of [
    ["rtl", "ltr"],
    ["ltr", "rtl"],
  ]) {
    await uptime.evaluate(
      (el, [page, part]) => {
        document.documentElement.dir = page;
        el.dir = part;
      },
      [outer, inner],
    );
    const segments = uptime.locator(".bless-uptime").first().locator(".bless-uptime__seg");
    for (const segment of [segments.first(), segments.last()]) {
      await segment.focus();
      const tip = await uptime.locator(".bless-uptime__tip").boundingBox();
      const { width } = page.viewportSize();
      assert.ok(tip.x >= 0 && tip.x + tip.width <= width, `${inner} tip inside ${outer} page`);
    }
  }
  await page.evaluate(() => (document.documentElement.dir = "ltr"));

  const novel = await openReference(page, url, "novel-box");
  const next = novel.locator(".bless-novel__more--btn");
  await checkTarget(next, min);
  await next.press("Enter");
  await expect(next).toHaveAttribute("aria-label", id ? "Baris berikutnya" : "Next line");
  await expect(next).toBeFocused();
  const line = await novel.locator(".bless-novel__text").boundingBox();
  const target = await next.boundingBox();
  assert.ok(target.x >= line.x + line.width - 16 || target.y >= line.y + line.height, "clear of the line");

  const splash = await openReference(page, url, "splash");
  const dialog = page.locator("dialog.bless-splash");
  const skip = dialog.locator(".bless-splash__skip");
  await expect(skip).toBeFocused();
  await skip.press("Escape");
  await expect(dialog).toHaveCount(0);
  const replay = splash.getByRole("button", { name: id ? "Putar ulang" : "Replay" });
  await replay.press("Enter");
  await expect(skip).toBeFocused();
  await expect(skip).toHaveText(id ? "Lewati" : "Skip");
  await checkTarget(skip, min);
  // a modal dialog keeps the focus off the covered page
  await page.keyboard.press("Tab");
  assert.ok(await page.evaluate(() => !document.activeElement.closest(".demo__preview .row")));
  await skip.press("Escape");
  await expect(dialog).toHaveCount(0);
  await expect(replay).toBeFocused();
}

// Seek, drag and resize keep full targets, reach both ends without a drag and keep their place.
export async function checkTravel(browser, url, id) {
  for (const [width, hasTouch] of [
    [320, true],
    [1366, false],
  ]) {
    const page = await browser.newPage({
      viewport: { width, height: 720 },
      hasTouch,
      reducedMotion: "reduce",
    });
    try {
      await checkSeeking(page, url, id, hasTouch ? 44 : 32);
      await checkDragging(page, url, id, hasTouch ? 44 : 32);
      await checkMoving(page, url, id, hasTouch ? 44 : 32);
    } finally {
      await page.close();
    }
  }
}

async function checkSeeking(page, url, id, min) {
  const full = async (...controls) => {
    for (const control of controls) await checkTarget(control, min);
  };
  // the ranges keep their own paint in forced colors, so the paint must be a system color
  const systemPaint = async (range) => {
    await page.emulateMedia({ forcedColors: "active", reducedMotion: "reduce" });
    const ink = () => range.evaluate((el) => getComputedStyle(el).getPropertyValue("--bless-color-text"));
    assert.equal((await ink()).trim(), "CanvasText");
    await page.emulateMedia({ forcedColors: "none", reducedMotion: "reduce" });
  };
  const ends = async (range, max) => {
    await range.press("End");
    await expect(range).toHaveValue(max);
    await range.press("Home");
    await expect(range).toHaveValue("0");
    await expect(range).toBeFocused();
  };

  const audio = await openReference(page, url, "audio-player");
  const seek = audio.locator(".bless-audio__seek");
  await expect(seek).toBeEnabled();
  await full(audio.locator(".bless-audio__toggle"), seek, audio.locator(".bless-audio__track").last());
  await ends(seek, await seek.getAttribute("max"));
  await expect(seek).toHaveAttribute("aria-valuetext", id ? "0:00 dari 0:02" : "0:00 of 0:02");

  const mini = await openReference(page, url, "mini-player");
  const bar = mini.locator(".bless-mini__seek");
  const buttons = mini.locator(".bless-mini__controls button");
  await full(bar, mini.locator(".bless-mini__track"), buttons.first(), buttons.nth(1), buttons.last());
  await ends(bar, "2640");
  await systemPaint(bar);
  await expect(bar).toHaveAttribute("aria-valuetext", id ? "0:00 dari 44:00" : "0:00 of 44:00");
  // the controls wrap on a narrow screen, so the title keeps its room
  assert.ok((await mini.locator(".bless-mini__title").boundingBox()).width > 150);
  await buttons.nth(1).press("Enter");
  await expect(buttons.nth(1)).toHaveAttribute("aria-label", id ? "Jeda" : "Pause");

  const sliders = await openReference(page, url, "slider");
  const volume = sliders.locator("input").first();
  await full(volume, sliders.locator("input").nth(1));
  await ends(volume, "100");
  await systemPaint(volume);
  await expect(volume).toHaveAttribute("aria-valuetext", "0%");

  const lyrics = await openReference(page, url, "lyrics");
  const lines = lyrics.locator(".bless-lyrics__line");
  await full(lines.first(), lines.last());
  for (const [line, at] of [
    [lines.last(), 43],
    [lines.first(), 0],
  ]) {
    await line.press("Enter");
    await expect(line).toHaveAttribute("aria-current", "true");
    await expect(line).toBeFocused();
    await expect(lyrics.locator("p")).toContainText(id ? `Posisi ${at} detik` : `: ${at} s`);
  }

  const transcript = await openReference(page, url, "transcript");
  const times = transcript.locator(".bless-transcript__time");
  await full(times.first(), times.last());
  for (const time of [times.last(), times.first()]) {
    await time.press("Enter");
    await expect(time).toBeFocused();
    await expect(time.locator("xpath=ancestor::li")).toHaveAttribute("aria-current", "time");
  }

  const carousel = await openReference(page, url, "carousel");
  const pause = carousel.locator(".bless-carousel__pause");
  const dots = carousel.locator(".bless-carousel__dot");
  await pause.press("Enter");
  await full(pause, dots.first(), dots.last(), carousel.locator(".bless-carousel__arrow--next"));
  const mark = (dot) => dot.evaluate((el) => getComputedStyle(el, "::before").borderTopWidth);
  for (const dot of [dots.last(), dots.first()]) {
    await dot.press("Enter");
    await expect(dot).toHaveAttribute("aria-current", "true");
    await expect(dot).toBeFocused();
  }
  assert.notEqual(await mark(dots.first()), await mark(dots.last()), "current without color");
  const peek = page.locator(".demo__preview").nth(1);
  const next = peek.locator(".bless-carousel__arrow--next");
  await full(next, peek.locator(".bless-carousel__arrow--prev"));
  // on a short slide the arrow rises to the pause button, which must not take its taps
  const short = carousel.locator(".bless-carousel").first();
  await short.locator(".bless-carousel__track > *").evaluateAll((slides) => {
    for (const slide of slides) Object.assign(slide.style, { height: "88px", minHeight: "0", overflow: "hidden" });
  });
  for (const part of [".bless-carousel__arrow--next", ".bless-carousel__pause"]) {
    await checkReach(short.locator(part), min);
  }
  for (let i = 0; i < 6; i++) await next.press("Enter");
  await expect(next).toHaveAttribute("aria-disabled", "true");
  await expect(next).toBeFocused();

  // with enough slides the dots wrap to more rows, and the arrows stay above them
  await carousel.locator(".bless-carousel").first().evaluate((el) => {
    el.style.width = "264px";
    const track = el.querySelector(".bless-carousel__track");
    for (let i = 0; i < 8; i++) track.append(track.firstElementChild.cloneNode(true));
  });
  await expect(dots).toHaveCount(13);
  const middle = async (part) => {
    const box = await carousel.locator(part).first().boundingBox();
    return box.y + box.height / 2;
  };
  const off = (await middle(".bless-carousel__arrow--next")) - (await middle(".bless-carousel__track"));
  assert.ok(Math.abs(off) <= 1, "the arrows stay at the middle of the slides");
}

async function checkDragging(page, url, id, min) {
  const full = async (...controls) => {
    for (const control of controls) await checkTarget(control, min);
  };

  const board = await openReference(page, url, "kanban");
  const grips = board.locator(".bless-kanban__grip");
  await full(grips.first(), grips.last());
  const grip = board.locator('[data-grip="0:0"]');
  await grip.press("Space");
  await grip.press("ArrowRight");
  const moved = board.locator('[data-grip="1:0"]');
  await expect(moved).toBeFocused();
  await expect(moved).toHaveAttribute("aria-pressed", "true");
  await expect(board.locator(".bless-kanban__card--held")).toHaveCSS("border-top-style", "dashed");
  await moved.press("Escape");
  await expect(grip).toBeFocused();

  const split = await openReference(page, url, "resizable");
  const dividers = split.locator('[role="separator"]');
  await expect(dividers.first()).toHaveAttribute("aria-label", id ? "Ubah ukuran" : "Resize");
  for (const [key, value] of [
    ["End", "80"],
    ["Home", "20"],
    ["Enter", "50"],
  ]) {
    await dividers.first().press(key);
    await expect(dividers.first()).toHaveAttribute("aria-valuenow", value);
    await expect(dividers.first()).toBeFocused();
    await checkReach(dividers.first(), min);
  }
  await checkReach(dividers.last(), min);
  // a press beside the line keeps its distance from it: a 1px move does not jump
  await expect(dividers.first()).toHaveAttribute("aria-valuenow", "50");
  await dividers.first().scrollIntoViewIfNeeded();
  const line = await dividers.first().boundingBox();
  const grab = { x: line.x + line.width / 2 + min / 2 - 2, y: line.y + line.height / 2 };
  await page.mouse.move(grab.x, grab.y);
  await page.mouse.down();
  await page.mouse.move(grab.x + 1, grab.y);
  await page.mouse.up();
  await expect(dividers.first()).toHaveAttribute("aria-valuenow", "50");

  const captcha = await openReference(page, url, "slider-captcha");
  const handle = captcha.locator(".bless-captcha__handle");
  await full(handle);
  await expect(captcha.locator(".bless-captcha__label")).toHaveText(
    id ? "Geser potongan ke celahnya" : "Slide the piece into the gap",
  );
  await handle.press("End");
  await expect(handle).toHaveAttribute("aria-valuenow", "100");
  await handle.press("Home");
  await expect(handle).toHaveAttribute("aria-valuenow", "0");
  // the gap is never at the left end, so this is a miss
  await handle.press("Enter");
  await expect(handle).toHaveText("✕");
  await expect(captcha.locator(".bless-captcha__live")).toHaveText(
    id ? "Belum pas, coba lagi" : "Not quite, try again",
  );
  await handle.press("ArrowRight");
  await expect(handle).toHaveText("→");

  const sticky = await openReference(page, url, "sticky-board");
  const add = sticky.locator(".bless-sticky__add");
  const notes = sticky.locator(".bless-sticky__note");
  const handles = sticky.locator(".bless-sticky__handle");
  const removes = sticky.locator(".bless-sticky__tool:last-child");
  await full(add, handles.first(), handles.last(), removes.first(), removes.last());
  assert.ok(
    await sticky.locator(".bless-sticky__board").evaluate((el) =>
      [...el.children].every((n) => n.offsetLeft >= 0 && n.offsetLeft + n.offsetWidth <= el.clientWidth),
    ),
    "every note stays on the board",
  );
  const left = () => notes.last().evaluate((el) => el.offsetLeft);
  const before = await left();
  await handles.last().press("ArrowLeft");
  await expect.poll(left).toBe(before - 10);
  // the note in use comes to the front, so a neighbor cannot keep its delete button covered
  await handles.first().focus();
  await checkReach(removes.first(), min);
  await removes.last().press("Enter");
  await expect(notes).toHaveCount(3);
  await expect(handles.last()).toBeFocused();
  for (let count = 2; count >= 0; count--) {
    await removes.first().press("Enter");
    await expect(notes).toHaveCount(count);
    await expect(count ? handles.first() : add).toBeFocused();
  }
}

// Move through a collection: full targets, and the focus lands where the next group starts.
async function checkMoving(page, url, id, min) {
  const full = async (...controls) => {
    for (const control of controls) await checkTarget(control, min);
  };
  const ends = (list) => [list.first(), list.last()];
  const underlined = async (part) => {
    await page.emulateMedia({ forcedColors: "active", reducedMotion: "reduce" });
    await expect(part).toHaveCSS("text-decoration-line", "underline");
    await page.emulateMedia({ forcedColors: "none", reducedMotion: "reduce" });
  };
  // the ink of the accent fill, not the ink of the page
  const inked = async (part) =>
    assert.ok(
      await part.evaluate((el) => {
        const probe = el.appendChild(document.createElement("span"));
        probe.style.color = "var(--bless-color-on-accent)";
        const same = getComputedStyle(probe).color === getComputedStyle(el).color;
        probe.remove();
        return same;
      }),
      part + " keeps the ink of its fill",
    );
  const example = async (slug) => {
    await page.goto(url.replace(/components\/$/, slug));
    await ready(page);
  };

  const view = await openReference(page, url, "data-view");
  const items = view.locator(".bless-dataview__items");
  const pager = view.locator(".bless-pagination__btn");
  await full(...ends(view.locator(".bless-toggle")), ...ends(pager));
  await pager.last().press("Enter");
  await expect(items).toBeFocused();
  await expect(view.locator('[aria-current="page"]')).toHaveText("2");

  const emoji = await openReference(page, url, "emoji-picker");
  const cells = emoji.locator(".bless-emoji__item");
  const search = emoji.locator('input[type="search"]');
  await full(search, ...ends(emoji.locator(".bless-emoji__group")), cells.first());
  // a narrow picker has fewer columns, and the arrow moves by the row that is on screen
  const row = () => page.evaluate(() => [document.activeElement.offsetLeft, document.activeElement.offsetTop]);
  await cells.first().focus();
  const from = await row();
  await page.keyboard.press("ArrowDown");
  const to = await row();
  assert.equal(to[0], from[0], "the arrow keeps the column");
  assert.ok(to[1] > from[1], "the arrow moves one row down");
  await page.keyboard.press("End");
  await expect(cells.last()).toBeFocused();
  // a new search keeps one Tab stop in the shorter grid, and a pick keeps it on the same emoji
  await search.fill("cat");
  await search.press("Tab");
  await expect(cells.first()).toBeFocused();
  await search.fill("");
  const third = emoji.locator('.bless-emoji__items [data-i="4"]');
  await third.press("Enter");
  await expect(emoji.locator('.bless-emoji__item[tabindex="0"]')).toBeFocused();

  const files = await openReference(page, url, "file-browser");
  const tiles = files.locator(".bless-files__tile");
  const views = files.locator(".bless-files__views button");
  await full(...ends(views), tiles.first());
  await tiles.first().press("Enter");
  const crumb = files.locator(".bless-files__path button");
  await expect(crumb).toBeVisible();
  await expect(tiles.first()).toBeFocused();
  await full(crumb);
  await crumb.press("Enter");
  await expect(tiles).toHaveCount(4);
  await expect(tiles.first()).toBeFocused();
  await views.last().press("Enter");
  await full(...ends(files.locator("tbody button")));
  await underlined(views.last());

  await example("layout-example");
  const layout = page.locator(".bless-layout");
  const menu = layout.locator(".bless-layout__header button").first();
  const links = layout.locator(".bless-sidebar-nav__link");
  await full(menu, layout.locator(".bless-layout__header button").last());
  if (min === 44) {
    // with reduced motion, a duration set on a wrapper cannot bring the slide back
    await layout.evaluate((el) => el.style.setProperty("--bless-duration-slow", "300ms"));
    await expect(layout.locator(".bless-layout__drawer--left")).toHaveCSS(
      "transition-duration",
      /^0s(, 0s)*$/,
    );
    await menu.press("Enter");
    await expect(links.first()).toBeFocused();
    await full(...ends(links));
    for (const part of ["header", "main", "footer"]) {
      await expect(layout.locator(`.bless-layout__body ~ ${part}, ${part}`).first()).toHaveAttribute("inert", "");
    }
    const drawer = await layout.locator(".bless-layout__drawer--left").boundingBox();
    assert.ok(drawer.x + drawer.width <= page.viewportSize().width - min, "the backdrop keeps a target");
    // an intrinsic width can wrap its text, and the backdrop keeps its target
    await layout.evaluate((el) => {
      el.style.setProperty("--_lw", "min-content");
      el.querySelector(".bless-layout__drawer--left").insertAdjacentHTML(
        "beforeend",
        `<p class="long">${"word ".repeat(80)}</p>`,
      );
    });
    const intrinsic = await layout.locator(".bless-layout__drawer--left").boundingBox();
    assert.ok(
      intrinsic.x + intrinsic.width <= page.viewportSize().width - min,
      `an intrinsic drawer leaves no backdrop: ${intrinsic.width}px wide`,
    );
    await layout.evaluate((el) => {
      el.style.setProperty("--_lw", "280px");
      el.querySelector(".long").remove();
    });
    await page.keyboard.press("Escape");
    await expect(menu).toBeFocused();
    await menu.press("Enter");
    await expect(links.first()).toBeFocused();
    await page.mouse.click(page.viewportSize().width - min / 2, 300);
    await expect(menu).toBeFocused();
    // a wider window puts the drawer beside the page, and the focus stays on its link
    const size = page.viewportSize();
    await menu.press("Enter");
    await expect(links.first()).toBeFocused();
    await page.setViewportSize({ width: 1000, height: size.height });
    await expect(layout.locator(".bless-layout__page")).not.toHaveAttribute("inert");
    await expect(links.first()).toBeFocused();
    await page.setViewportSize(size);
    // the header leaves on scroll, and comes back for the control that has the focus
    await menu.blur();
    await page.evaluate(() => scrollTo({ top: 600, behavior: "instant" }));
    await expect(layout).toHaveClass(/bless-layout--hidden/);
    await menu.focus();
    await expect.poll(async () => (await menu.boundingBox()).y).toBeGreaterThanOrEqual(0);
  } else {
    await full(...ends(links));
  }

  const bar = await openReference(page, url, "menubar");
  const triggers = bar.locator(".bless-menubar button");
  const entries = bar.locator('.bless-menu__item:visible');
  await full(...ends(triggers));
  await triggers.first().focus();
  await page.keyboard.press("ArrowRight");
  await expect(triggers.nth(1)).toBeFocused();
  await page.keyboard.press("Enter");
  await expect(entries.first()).toBeFocused();
  await full(...ends(entries));
  await page.keyboard.press("Enter");
  await expect(triggers.nth(1)).toBeFocused();

  const nav = await openReference(page, url, "navigation-menu");
  const heads = nav.locator(".bless-navmenu__trigger");
  const subs = nav.locator(".bless-navmenu__link");
  await full(...ends(heads));
  await underlined(heads.first());
  await heads.nth(1).press("Enter");
  await expect(subs.first()).toBeFocused();
  await full(...ends(subs));
  const panel = await nav.locator(".bless-navmenu__panel").boundingBox();
  assert.ok(panel.x >= 0 && panel.x + panel.width <= page.viewportSize().width, "the panel stays on screen");
  await subs.first().press("Enter");
  await expect(heads.nth(1)).toBeFocused();
  await expect(heads.nth(1)).toHaveAttribute("aria-expanded", "false");
  // on a short screen, a long menu scrolls in its panel and the last link stays in reach
  const viewport = page.viewportSize();
  await page.setViewportSize({ width: 660, height: 360 });
  await heads.nth(1).press("Enter");
  await expect(subs.first()).toBeFocused();
  await nav.locator(".bless-navmenu__grid").evaluate((grid) => {
    while (grid.children.length < 16) grid.append(grid.firstElementChild.cloneNode(true));
    // the panel measures its new length
    window.dispatchEvent(new Event("resize"));
  });
  await expect
    .poll(async () => {
      const box = await nav.locator(".bless-navmenu__panel").boundingBox();
      const head = await heads.nth(1).boundingBox();
      const beside = box.y + box.height <= head.y || box.y >= head.y + head.height;
      return beside && box.y >= 0 && box.y + box.height <= 361;
    })
    .toBe(true);
  await checkReach(subs.last(), min);
  await page.keyboard.press("Escape");
  await page.setViewportSize(viewport);

  const pages = await openReference(page, url, "pagination");
  const long = pages.locator(".bless-pagination").first();
  const short = pages.locator(".bless-pagination").nth(1);
  const name = (n) => (id ? `Halaman ${n}` : `Page ${n}`);
  await full(...ends(long.locator(".bless-pagination__btn")));
  await long.getByRole("button", { name: name(8), exact: true }).press("Enter");
  await expect(long.getByRole("button", { name: name(8), exact: true })).toBeFocused();
  const next = short.locator(".bless-pagination__btn").last();
  await next.press("Enter");
  await expect(next).toBeFocused();
  for (let i = 0; i < 3; i++) await next.press("Enter");
  await expect(short.locator('[aria-current="page"]')).toBeFocused();
  await underlined(short.locator('[aria-current="page"]'));
  await inked(short.locator('[aria-current="page"]'));

  const folio = await openReference(page, url, "portfolio-grid");
  const filters = folio.locator(".bless-folio__filters button");
  await full(...ends(filters));
  await filters.nth(1).press("Enter");
  await expect(filters.nth(1)).toBeFocused();
  await expect(filters.nth(1)).toHaveAttribute("aria-pressed", "true");
  await underlined(filters.nth(1));

  const posters = await openReference(page, url, "poster-row");
  const arrows = posters.locator(".bless-posters__nav button");
  await full(...ends(arrows));
  await expect(arrows.first()).toHaveAttribute("aria-disabled", "true");
  for (let i = 0; i < 12 && (await arrows.last().getAttribute("aria-disabled")) !== "true"; i++) {
    await arrows.last().press("Enter");
    await page.waitForTimeout(100);
  }
  await expect(arrows.last()).toHaveAttribute("aria-disabled", "true");
  await expect(arrows.last()).toBeFocused();
  // the glyph dims and the button does not, so that the focus outline stays opaque
  await expect(arrows.last()).toHaveCSS("opacity", "1");
  await expect(arrows.last().locator("span")).toHaveCSS("opacity", "0.35");

  const library = await openReference(page, url, "prompt-library");
  const tags = library.locator(".bless-prompts__tags button");
  const rows = library.locator(".bless-prompts__list button");
  await full(library.locator('input[type="search"]'), ...ends(tags), rows.first());
  await rows.first().press("Enter");
  await expect(library.locator(".bless-prompts__head")).toBeFocused();
  await underlined(rows.first());
  const use = library.locator(".bless-prompts__use");
  await full(library.locator(".bless-prompts__field input").first(), use);
  await inked(use);

  const found = await openReference(page, url, "search-results");
  const turn = found.locator(".bless-pagination__btn").last();
  await full(
    ...ends(found.locator(".bless-facets__option")),
    found.locator("select"),
    ...ends(found.locator(".bless-pagination__btn")),
  );
  await turn.press("Enter");
  await expect(found.locator(".bless-results__list")).toBeFocused();

  const side = await openReference(page, url, "sidebar-nav");
  const sections = side.locator(".bless-sidebar-nav__link");
  await full(...ends(sections));
  await sections.nth(2).press("Enter");
  await expect(sections.nth(2)).toBeFocused();
  await expect(sections.nth(2)).toHaveCSS("text-decoration-line", "underline");

  await example("stage-example");
  const stage = page.locator(".bless-stage");
  const marks = stage.locator(".bless-sidebar-nav__link");
  if (min === 44) {
    const toggle = stage.locator(".bless-stage__toggle");
    await full(toggle);
    await toggle.press("Enter");
    await expect(marks.first()).toBeFocused();
    await expect(stage.locator(".bless-stage__main")).toHaveAttribute("inert", "");
    await full(...ends(marks));
    await page.keyboard.press("Escape");
    await expect(toggle).toBeFocused();
    await toggle.press("Enter");
    await expect(marks.first()).toBeFocused();
    // a choice in the drawer closes it, and the focus goes back to its button
    await marks.nth(2).press("Enter");
    await expect(toggle).toBeFocused();
    await page.emulateMedia({ forcedColors: "active", reducedMotion: "reduce" });
    await expect(stage.locator(".bless-stage__toggle-bar")).toHaveCSS("border-top-style", "solid");
    await expect(stage.locator(".bless-stage__side")).toHaveCSS("transition-duration", "0s");
    await page.emulateMedia({ forcedColors: "none", reducedMotion: "reduce" });
  } else {
    await full(...ends(marks));
  }

  const steps = await openReference(page, url, "steps");
  const done = steps.locator("button.bless-steps__marker");
  await checkReach(done.first(), min);
  // two done steps without a description wrap to two rows, and keep their targets apart
  const forward = steps.locator(".row button").last();
  await forward.click();
  await forward.click();
  const wrapped = steps.locator(".bless-steps--horizontal");
  await wrapped.evaluate((el) => (el.style.inlineSize = "1px"));
  const [upper, lower] = [await done.nth(1).boundingBox(), await done.nth(2).boundingBox()];
  assert.ok(lower.y - upper.y >= min, `wrapped step targets overlap: ${lower.y - upper.y}px apart`);
  await wrapped.evaluate((el) => (el.style.inlineSize = ""));
  await done.first().press("Enter");
  const current = steps.locator(".bless-steps__item--current").first();
  await expect(current).toBeFocused();
  await expect(current).toHaveAttribute("aria-current", "step");
  await expect(current.locator(".bless-steps__marker")).toHaveCSS("border-top-width", "2px");

  const stores = await openReference(page, url, "store-locator");
  const find = stores.locator('input[type="search"]');
  await full(find, ...ends(stores.locator(".bless-stores__links a")), ...ends(stores.locator(".bless-stores__pick")));
  await find.fill("menteng");
  await expect(stores.locator(".bless-stores__store")).toHaveCount(1);
  await expect(find).toBeFocused();
}

async function openReference(page, url, slug) {
  await page.goto(url + slug);
  await ready(page);
  const preview = page.locator(".demo__preview").first();
  assert.ok(await preview.evaluate((el) => el.scrollWidth <= el.clientWidth), slug);
  return preview;
}

async function checkDestination(row) {
  await checkTarget(row);
  const hits = await row.evaluate((el) => {
    el.scrollIntoView({ block: "center", behavior: "instant" });
    const { left, right, top, bottom } = el.getBoundingClientRect();
    const x = (left + right) / 2;
    const y = (top + bottom) / 2;
    const link = el.querySelector("a");
    return [[left + 2, y], [right - 2, y], [x, top + 2], [x, bottom - 2], [x, y]].map(
      ([a, b]) => link.contains(document.elementFromPoint(a, b)),
    );
  });
  assert.ok(hits.every(Boolean), row + " should lead to one destination at every edge");
}

async function checkTarget(control, min = 44) {
  await expect(control).toBeVisible();
  const size = await control.boundingBox();
  // Firefox can report a 44px edge as 43.99997 at a fractional scroll position.
  assert.ok(
    size && Math.min(size.width, size.height) + 0.001 >= min,
    control + ` ${min}px target`,
  );
}

// A divider draws its target with a pseudo-element, so ask what the pointer reaches.
async function checkReach(control, min) {
  const reached = await control.evaluate((el, half) => {
    el.scrollIntoView({ block: "center", behavior: "instant" });
    const { left, right, top, bottom } = el.getBoundingClientRect();
    const x = (left + right) / 2;
    const y = (top + bottom) / 2;
    return [[x - half, y], [x + half, y], [x, y - half], [x, y + half]].every(
      ([a, b]) => el.contains(document.elementFromPoint(a, b)),
    );
  }, min / 2 - 1);
  assert.ok(reached, control + ` ${min}px reach`);
}

async function checkTouchTargets(page, url) {
  const preview = page.locator(".demo__preview").first();
  for (const [slug, selector] of [
    ["read-receipt", ".bless-receipt__retry"],
    ["permission-matrix", ".bless-check-target:has(input:enabled)"],
    ["seat-picker", ".bless-seats__seat:not([aria-disabled])"],
    ["key-value-editor", ".bless-kv__remove"],
    ["thread", ".bless-thread__toggle"],
    ["color-swatches", ".bless-swatches__swatch"],
    ["gherkin", ".bless-gherkin__copy"],
    ["attachment", ".bless-attachment__remove"],
    ["balance-card", ".bless-balance__eye"],
    ["chat-history", ".bless-chats__item:not(.is-selected) .bless-chats__open"],
    ["continue-watching", ".bless-resume__x"],
    ["journal-entry", ".bless-journal__x"],
    ["lesson-video", ".bless-lesson__time"],
    ["line-item-editor", ".bless-lines__x"],
    ["notification-inbox", ".bless-inbox__dismiss"],
    ["notification-prefs", ".bless-notify__cell .bless-check-target:has(input:enabled)"],
    ["order-history", ".bless-orders__again"],
    ["order-list", ".bless-order__down:enabled"],
    ["panel", ".bless-panel__toggle"],
    ["play-queue", ".bless-queue__x"],
    ["sortable", ".bless-sortable__grip"],
    ["tree-table", ".bless-treetable__toggle"],
    ["version-history", ".bless-versions__restore"],
    ["workout-log", ".bless-check-target:has(.bless-workout__check:enabled)"],
  ]) {
    await page.goto(url + slug);
    await ready(page);
    if (slug === "notification-inbox") await preview.locator("button").first().tap();
    const control = preview.locator(selector).first();
    await checkTarget(control);
    assert.ok(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth), slug);

    if (slug === "key-value-editor") {
      await checkLabel(preview.locator(".bless-check-target:has(input:enabled)").first(), slug);
    }
    if (["permission-matrix", "workout-log", "notification-prefs"].includes(slug)) {
      await checkLabel(control, slug);
    }
    if (slug === "notification-prefs") {
      const event = preview.locator(".bless-notify__label").first();
      assert.ok(await event.evaluate((el) => el.clientWidth >= 80), "room for the event name");
    }
    if (slug === "workout-log") {
      const last = preview.locator(".bless-workout__last").first();
      assert.ok(await last.evaluate((el) => el.clientWidth >= 44), "room for the previous set");
    }
    if (slug === "balance-card") {
      const masked = await control.getAttribute("aria-pressed");
      await control.tap({ position: { x: 4, y: 22 } });
      await expect(control).toHaveAttribute("aria-pressed", String(masked !== "true"));
      await control.press("Space");
      await expect(control).toHaveAttribute("aria-pressed", masked);
    }
    if (slug === "notification-inbox") {
      const items = preview.locator(".bless-inbox__open");
      const titles = await items.allTextContents();
      await control.tap({ position: { x: 4, y: 22 } });
      assert.deepEqual(await items.allTextContents(), titles.slice(1));
    }
    if (slug === "tree-table") {
      const nested = preview.locator(".bless-treetable__toggle").nth(1);
      await nested.press("Enter");
      assert.equal(await nested.getAttribute("aria-expanded"), "true");
      const table = preview.locator(".bless-treetable__scroll");
      assert.ok(await table.evaluate((el) => el.scrollWidth > el.clientWidth));
      assert.ok(
        await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth),
        slug,
      );
    }
    if (slug === "seat-picker") {
      const map = preview.locator(".bless-seats__map").first();
      assert.ok(await map.evaluate((el) => el.scrollWidth > el.clientWidth));
      const last = preview.locator(selector).last();
      await last.tap();
      assert.equal(await last.getAttribute("aria-pressed"), "true");
      assert.ok(await map.evaluate((el) => el.scrollLeft > 0));
    }
  }
}

// Tap outside the native checkbox, then toggle again from the keyboard.
async function checkLabel(label, slug) {
  const check = label.locator("input");
  const before = await check.isChecked();
  // The workout table can clip this corner until the row scrolls horizontally.
  await label.scrollIntoViewIfNeeded();
  await expect(label).toBeInViewport({ ratio: 1 });
  await label.tap({ position: { x: 4, y: 4 } });
  assert.equal(await check.isChecked(), !before, slug);
  await check.press("Space");
  assert.equal(await check.isChecked(), before, slug);
}

async function checkFeedback(page, url, id) {
  const preview = page.locator(".demo__preview").first();
  const visit = async (name) => {
    await page.goto(url + name);
    await ready(page);
    assert.ok(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth), name);
  };
  const checkTarget = async (control) => {
    const box = await control.boundingBox();
    assert.ok(box.width >= 44 && box.height >= 44);
  };

  for (const name of ["password-input", "password-meter"]) {
    await visit(name);
    const input = preview.locator("input");
    const meter = preview.getByRole("meter");
    assert.equal(
      await meter.getAttribute("aria-label"),
      id ? "Kekuatan kata sandi: Cukup" : "Password strength: Fair",
    );
    await input.press("End");
    await input.press("!");
    assert.equal(
      await meter.getAttribute("aria-label"),
      id ? "Kekuatan kata sandi: Kuat" : "Password strength: Strong",
    );
    assert.equal(await preview.locator("[aria-live]").innerText(), id ? "Kuat" : "Strong");
    if (name === "password-input") {
      const toggle = preview.getByRole("button", {
        name: id ? "Tampilkan kata sandi" : "Show password",
      });
      await checkTarget(toggle);
      await toggle.press("Space");
      assert.equal(await input.getAttribute("type"), "text");
      assert.equal(await input.inputValue(), "Megumi1!");
    }
  }

  await visit("json-viewer");
  const tree = preview.getByRole("tree");
  const omitted = tree.getByText(id ? "… 2 item lainnya" : "… 2 more", { exact: true });
  assert.ok(await omitted.isVisible());
  const root = tree.locator("summary").first();
  await root.press("ArrowLeft");
  assert.ok(await omitted.isHidden());
  await root.press("ArrowRight");
  await root.press("End");
  assert.match(await tree.locator(":focus").innerText(), /2: "square"/);

  await visit("diff");
  assert.equal(
    await preview.locator(".bless-diff__sr").textContent(),
    id ? "3 baris ditambahkan, 1 baris dihapus" : "3 lines added, 1 removed",
  );
  await preview.getByRole("switch").press("Space");
  assert.deepEqual(
    await preview.getByRole("columnheader").allTextContents(),
    id ? ["Sebelum", "Sesudah"] : ["Before", "After"],
  );
  const fold = preview.getByRole("button", {
    name: id ? "Tampilkan 13 baris yang tidak berubah" : "Show 13 unchanged lines",
  });
  await checkTarget(fold);
  await fold.press("Enter");
  assert.ok(await fold.isHidden());
  assert.ok(
    await preview
      .getByRole("region", { name: "main.ts" })
      .evaluate((el) => el === document.activeElement),
  );
}

function checkEditions() {
  const rules = readFileSync("apps/docs/dist/_redirects", "utf8");
  assert.doesNotMatch(rules, /^\/id\/components/m);
  const routes = componentPages({ index: true }).map((path) => "/id" + path);
  assert.deepEqual(contentPages("id/components").sort(), routes.sort());
  for (const id of [false, true]) {
    const index = JSON.parse(readFileSync(`apps/docs/dist/search${id ? "-id" : ""}.json`, "utf8"));
    const urls = new Set(index.map(({ url }) => url));
    assert.ok(index.every(({ url }) => /^\/id(?:\/|$)/.test(url) === id));
    for (const url of urls) assert.doesNotMatch(url, /(?:-frame|\/site-full|\/(?:layout|stage)-example)$/);
    assert.ok(urls.has(id ? "/id" : "/"));
    for (const page of componentPages()) {
      assert.ok(urls.has((id ? "/id" : "") + page), "Missing search entry for " + page);
    }
  }
  for (const page of componentPages()) {
    // Button and Excerpt have separately authored examples in each language.
    if (page === "/components/button" || page === "/components/excerpt") continue;
    const english = readFileSync("apps/docs" + page + ".md", "utf8");
    const local = readFileSync("apps/docs/id" + page + ".md", "utf8");
    const references = /demos\/[\w-]+\.svelte|<PropsTable name="\w+"/g;
    const imports = /import \{ [^{}]+ \} from "blessing-ui"/g;
    assert.match(local, /^## Penggunaan \{#usage\}\s+\S/m, page);
    assert.equal(
      local.match(/<Demo\b/g)?.length ?? 0,
      english.match(/<Demo\b/g)?.length ?? 0,
      page,
    );
    assert.deepEqual(local.match(imports), english.match(imports), page);
    assert.deepEqual(local.match(references), english.match(references), page);
  }
}

function checkReference() {
  const translations = JSON.parse(readFileSync("apps/docs-kit/id/api.json", "utf8"));
  const descriptions = new Set();
  for (const row of Object.values(metadata)) {
    for (const item of [...row.props, ...row.events, ...row.slots, ...row.exposed]) {
      if (item.description) descriptions.add(item.description);
    }
  }
  assert.deepEqual(new Set(Object.keys(translations)), descriptions);
  const cells = new Map(Object.entries(translations).map(([en, id]) => [cell(en), cell(id)]));
  for (const page of componentPages()) {
    assert.deepEqual(referenceRows("/id" + page), referenceRows(page, cells), page);
  }
}

function cell(text) {
  const escaped = text.replaceAll("&", "&amp;").replaceAll("<", "&lt;").replaceAll(">", "&gt;").replaceAll('"', "&quot;");
  return `<td>${escaped}</td>`;
}

function referenceRows(page, translations) {
  const html = readFileSync("apps/docs/dist" + page + ".html", "utf8");
  const tables = html.match(/<div class="props-table">[\s\S]*?<\/div>/g) ?? [];
  // Translate only plain description cells. Compare every other cell byte for byte.
  return tables.flatMap((table) =>
    [...table.matchAll(/<tbody>([\s\S]*?)<\/tbody>/g)].map(([, body]) =>
      body.replace(/<td>[^<]*<\/td>/g, (td) => translations?.get(td) ?? td),
    ),
  );
}

async function switchCatalogLanguage(page, base) {
  await page.goto(base + "/id/components/");
  await ready(page);
  const index = page.locator(".component-index");
  const q = index.locator("input");
  const group = index.locator("select");
  await q.fill("persetujuan berikutnya");
  const match = index.locator("a:visible");
  const value = await match.evaluate((el) => el.closest("section").dataset.group);
  await group.selectOption(value);
  for (const prefix of ["", "/id"]) {
    await page.locator(".VPNavBarTranslations button").press("Enter");
    const alternate = page.locator(".VPNavBarTranslations [data-language-link]");
    // WebKit cannot focus the link until the menu becomes visible.
    await alternate.waitFor({ state: "visible" });
    await alternate.press("Enter");
    await page.waitForURL((url) => url.pathname === prefix + "/components/");
    await ready(page);
    assert.equal(await q.inputValue(), "persetujuan berikutnya");
    assert.equal(await group.inputValue(), value);
    assert.equal(await match.getAttribute("href"), prefix + "/components/approval-flow");
  }
  await page.keyboard.press("Control+k");
  const search = page.locator(".kit-search input");
  await search.fill("Tinjauan produser");
  assert.equal(await page.locator(".kit-hits a").first().getAttribute("href"), "/id/components/approval-flow");
  await search.press("Enter");
  await page.waitForURL(base + "/id/components/approval-flow");
  await ready(page);
  const preview = page.locator(".demo__preview").first();
  assert.equal(await preview.evaluate((el) => el.closest("[lang]").lang), "id");
  await preview.getByRole("button", { name: "Setujui" }).press("Enter");
  await preview.getByText("Menunggu: Tinjauan sponsor", { exact: true }).waitFor();
  await page.reload();
  await ready(page);
  await preview.getByRole("button", { name: "Tolak" }).press("Enter");
  await preview.getByText("Berhenti: ada langkah yang ditolak", { exact: true }).waitFor();

  // Search keys are unchanged. The empty state and the restored status use the active language.
  await page.goto(base + "/id/components/data-table");
  await ready(page);
  const table = page.locator(".demo__preview").first();
  const filter = table.getByPlaceholder("Cari…", { exact: true });
  await filter.fill("no-such-episode");
  await table.getByText("Tidak ada baris.", { exact: true }).waitFor();
  await filter.clear();
  await table.locator("tbody").getByText("Sudah tayang", { exact: true }).first().waitFor();

  await page.goto(base + "/id/components/calendar");
  await ready(page);
  const firstDay = page.locator('.demo__preview [role="gridcell"][id$="-09-01"]').first();
  assert.equal(await firstDay.innerText(), "1");
  assert.match(await firstDay.getAttribute("aria-label"), /\b1 September 2019\b/);

  // Localized day names still pair with HH:MM selection keys.
  await page.goto(base + "/id/components/availability-grid");
  await ready(page);
  const selected = page.locator('.demo__preview [role="gridcell"][aria-selected="true"]');
  assert.equal(await selected.count(), 5);
  await selected.first().press("Space");
  assert.equal(await selected.count(), 4);

  await page.goto(base + "/id/components/language-switcher");
  await ready(page);
  const links = page.locator(".demo__preview nav.bless-lang");
  assert.equal(await links.locator('[aria-current="true"]').getAttribute("lang"), "id");
  assert.equal(await links.locator('[lang="en"]').innerText(), "English");
}

async function beforeHydration(browser, base) {
  const page = await browser.newPage({
    javaScriptEnabled: false,
    viewport: { width: 320, height: 640 },
    hasTouch: true,
  });
  try {
    for (const prefix of ["", "/id"]) {
      await page.goto(base + prefix + "/components/");
      const index = page.locator(".component-index");
      assert.ok(await index.locator("form").isHidden());
      const names = await index.locator("[data-exports]:visible").evaluateAll((cards) =>
        cards.flatMap((card) => card.dataset.exports.split(" ")),
      );
      assert.deepEqual(names.sort(), Object.keys(metadata).sort());
      await page.goto(base + prefix + "/components/password-input");
      assert.equal(
        await page.getByRole("meter").getAttribute("aria-label"),
        prefix ? "Kekuatan kata sandi: Cukup" : "Password strength: Fair",
      );
    }
    await page.goto(base + "/components/alert");
    // AlertBasic has no CSS of its own. Its imported component needs styles on first paint.
    assert.equal(await page.locator('head link[href$="/BlessAlert.css"]').count(), 1);
    assert.ok(await page.locator(".demo__preview .bless-alert").first().isVisible());
  } finally {
    await page.close();
  }
}

async function customize(page, id) {
  const lab = page.locator(".button-lab");
  const action = lab.locator(".chapter button");
  const target = await action.boundingBox();
  assert.ok(target.height >= 44 && target.y + target.height < 640);
  for (const size of ["md", "lg", "sm"]) {
    await lab.locator("select").last().selectOption(size);
    await checkReadingMark(page, action, lab.locator(".chapter [role=status]"));
  }
  await action.press("Enter");
  await lab.locator("select").first().selectOption("solid");
  assert.equal(await action.innerText(), id ? "Urungkan" : "Undo");
  // Wait for a stable box after the press animation before measuring the target.
  await action.scrollIntoViewIfNeeded();
  assert.ok((await action.boundingBox()).height >= 44);
  await lab.locator(".demo__toggle").tap();
  await lab.locator(".code-tools button").tap();
  const source = readFileSync(
    `apps/docs/demos/FirstButton${id ? "Id" : ""}.svelte`,
    "utf8",
  );
  assert.equal(
    await page.evaluate(() => window.copied),
    source.trimEnd().replace('variant="outline"', 'variant="solid" size="sm"'),
  );
  await action.press("Space");
  assert.equal(
    await lab.locator(".chapter p").innerText(),
    id ? "Belum dibaca" : "Unread",
  );
  assert.ok(
    await page.evaluate(
      () =>
        document.body.scrollWidth <= innerWidth &&
        [...document.querySelectorAll("main pre, main table")].every(
          (el) => el.scrollWidth <= el.clientWidth,
        ),
    ),
  );
}

async function saveDraft(page, id) {
  const save = page.locator(".demo__preview .bless-button").last();
  await save.press("Enter");
  assert.equal(await save.getAttribute("aria-busy"), "true");
  await page.keyboard.press("Enter");
  assert.ok(await save.evaluate((el) => el === document.activeElement));
  await page
    .locator('.demo__preview [role="status"]', {
      hasText: id ? "Tersimpan" : "Saved",
    })
    .waitFor();
  assert.equal(await save.getAttribute("aria-busy"), null);
}

async function catalog(page, url, id) {
  await page.goto(url + "?q=approval-flow");
  await ready(page);
  const index = page.locator(".component-index");
  const q = index.locator("input");
  const group = index.locator("select");
  const matches = index.locator("section:visible a:visible");
  await page.keyboard.press("/");
  assert.ok(await q.evaluate((el) => document.activeElement === el));
  assert.equal(await matches.count(), 1);
  const prefix = id ? "/id" : "";
  const query = id ? "persetujuan berikutnya" : "signs off next";
  await q.fill(query);
  await q.press("Enter");
  assert.equal(await matches.getAttribute("href"), prefix + "/components/approval-flow");
  assert.ok(await matches.evaluate((el) => document.activeElement === el));
  await page.keyboard.press("Enter");
  await page.waitForURL("**/components/approval-flow");
  await ready(page);
  const review = id ? "Tinjauan produser" : "Producer review";
  await page.locator(".demo__preview").getByText(review, { exact: true }).first().waitFor();
  await page.locator(".demo__toggle").first().tap();
  await page.locator(".demo__code .code-tools button").first().tap();
  const source = await page.evaluate(() => window.copied);
  assert.ok(source.includes(`title: "${review}"`));
  assert.equal(source.includes("provideLabels(labelsId)"), id);
  await page.locator(`.related-blocks a[href="${prefix}/blocks/timesheet"]`).tap();
  await page.waitForURL("**/blocks/timesheet");
  assert.ok(
    await page
      .locator(`.block__used a[href="${prefix}/components/approval-flow"]`)
      .isVisible(),
  );
  await page.goBack();
  await page.goBack();
  await ready(page);
  assert.equal(await q.inputValue(), query);
  await q.fill("BlessField");
  await group.selectOption({ label: id ? "Formulir" : "Forms" });
  assert.ok(await index.locator(`a[href="${prefix}/components/form"]`).isVisible());
  await group.selectOption({ label: id ? "Komponen dasar" : "Primitives" });
  assert.equal(await matches.count(), 0);
  assert.match(
    await index.getByRole("status").innerText(),
    id ? /Tidak ada hasil/ : /No matches/,
  );
  await index.locator("button").tap();
  assert.equal(await q.inputValue(), "");
  assert.equal(await group.inputValue(), "");
  assert.ok(await q.evaluate((el) => document.activeElement === el));
  await q.fill("BlessExcerpt");
  await matches.tap();
  await page.waitForURL(url + "excerpt");
  await ready(page);
}

async function readPassages(page, id) {
  const previews = page.locator(".demo__preview");
  const modal = page.getByRole("dialog");
  for (const i of [0, 1]) {
    const demo = previews.nth(i);
    const expand = demo.locator(".bless-excerpt__footer button").first();
    const reader = demo.locator(".bless-excerpt__footer button").last();
    if (!i) await expand.tap();
    await reader.press("Enter");
    await modal.waitFor();
    await page.keyboard.press("Escape");
    await modal.waitFor({ state: "hidden" });
    assert.ok(await reader.evaluate((el) => el === document.activeElement));
    assert.equal(await expand.getAttribute("aria-expanded"), String(i === 0));
    assert.equal(
      await demo.getByRole("status").innerText(),
      "open = " + String(i === 0),
    );
  }
  await page.locator(".demo__toggle").first().tap();
  await page.locator(".demo__code .code-tools button").first().tap();
  const source = readFileSync(
    `apps/docs/demos/ExcerptChapter${id ? "Id" : ""}.svelte`,
    "utf8",
  );
  assert.equal(
    await page.evaluate(() => window.copied),
    source.trimEnd().replace("$state(false)", "$state(true)"),
  );
  await page.locator(".guide-links a").last().press("Enter");
  assert.equal(await page.evaluate(() => document.activeElement.id), "api");
  await page.locator('.component-guide a[href="#example"]').press("Enter");
  assert.equal(await page.evaluate(() => document.activeElement.id), "example");
}

async function checkPress(page, base) {
  const url = base + "/components/button";
  const button = page.locator(".chapter button").first();
  for (const [query, animation] of [
    ["", "bless-follow"],
    ["?expression=composition", "bless-frame"],
    ["?expression=dialogue", "bless-answer"],
    ["?expression=narration", "bless-read"],
    ["?expression=narration&motion=off", "none"],
  ]) {
    await page.goto(url + query);
    await ready(page);
    await button.press("Enter");
    const motion = () =>
      button.evaluate((el) => getComputedStyle(el, "::after").animationName);
    assert.equal(await motion(), animation);
    await page.emulateMedia({ reducedMotion: "reduce" });
    assert.equal(await motion(), "none");
    await page.emulateMedia({ reducedMotion: "no-preference" });
  }
  await page.locator(".button-lab select").first().selectOption("solid");
  await page.evaluate(() => {
    document.documentElement.dataset.theme = "dark";
    document.documentElement.classList.add("dark");
  });
  await button.hover();
  await page.mouse.down();
  for (const palette of [
    "megumi",
    "utaha",
    "izumi",
    "michiru",
    "eriri",
    "tomoya",
  ]) {
    const colors = await button.evaluate((el, name) => {
      document.documentElement.dataset.palette = name;
      const style = getComputedStyle(el);
      const probe = document.createElement("span");
      probe.style.background = "var(--bless-color-accent)";
      probe.style.color = "var(--bless-color-on-accent)";
      el.append(probe);
      const expected = getComputedStyle(probe);
      const matches =
        style.backgroundColor === expected.backgroundColor &&
        style.color === expected.color;
      probe.remove();
      return matches;
    }, palette);
    assert.ok(
      colors,
      `Night ${palette} must pair pressed ink and fill while hovering`,
    );
  }
  await page.mouse.up();
}
