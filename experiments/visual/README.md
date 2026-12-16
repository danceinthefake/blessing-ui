# Phase 4 · Visual checks

Keep the existing [visual report](../../e2e/visual.mjs) for the full catalog. It compares two builds on the same runner, lists added and removed demos, and checks whether changed demos also differ from themselves. Use Playwright snapshots for specific states that need a clear pass or fail, such as the draft in Studio after an edit.

The [snapshot tests](demos.spec.mjs) cover Button, the Studio editor, and World Clock in light and dark themes. They use the first demo on each page. The tests use Chromium at 1200 × 900, a threshold of 0.1, and a tolerance of four pixels. They use local, disposable baselines. Create and compare the pictures with the same browser, fonts, and operating system.

### Run the visual comparison

From the repository root, build and serve the reference docs in one terminal.

```sh
pnpm install --frozen-lockfile
pnpm docs:build
pnpm --filter docs exec vitepress preview --port 4295
```

In another terminal, capture the reference once. Use the second command to compare a candidate. Set `E2E_BASE_URL` to the candidate's preview URL if it uses another port.

```sh
pnpm exec playwright test -c experiments/visual --update-snapshots=all
pnpm exec playwright test -c experiments/visual --update-snapshots=none
```

### What the pilot detected

- The unchanged build passed all six checks. When the minute changed, both live clock checks failed. Fixing time only for World Clock made repeat runs stable.
- A temporary CSS change to the Button demo changed over 12,000 pixels in each theme. Only the two Button checks failed. After removal, all six passed.
- The current report can classify changing content as unstable. A snapshot alone cannot tell whether a clock moved or its design changed. Give each dynamic example a known input before using its snapshot as a release check.
