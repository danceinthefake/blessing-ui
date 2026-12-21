// @vitest-environment node
import { render } from "svelte/server";
import { describe, expect, it } from "vitest";
import BlessBadge from "./components/BlessBadge.svelte";
import BlessButton from "./components/BlessButton.svelte";
import BlessDash from "./components/BlessDash.svelte";
import BlessIcon from "./components/BlessIcon.svelte";
import BlessLink from "./components/BlessLink.svelte";
import BlessLollipop from "./components/BlessLollipop.svelte";
import BlessSeparator from "./components/BlessSeparator.svelte";
import BlessSkew from "./components/BlessSkew.svelte";
import BlessSpinner from "./components/BlessSpinner.svelte";
import BlessText from "./components/BlessText.svelte";
import BlessThemeToggle from "./components/BlessThemeToggle.svelte";
import BlessToggle from "./components/BlessToggle.svelte";
import BlessToggleGroup from "./components/BlessToggleGroup.svelte";

const cases = [
  ["BlessBadge", BlessBadge, {}],
  ["BlessButton", BlessButton, { variant: "solid", color: "accent" }],
  ["BlessDash", BlessDash, {}],
  ["BlessIcon", BlessIcon, { name: "sun" }],
  ["BlessLink", BlessLink, { href: "/docs", external: true }],
  ["BlessSeparator", BlessSeparator, { label: "OR" }],
  ["BlessSkew", BlessSkew, { color: "accent" }],
  ["BlessSpinner", BlessSpinner, {}],
  ["BlessText", BlessText, { size: "lg" }],
  ["BlessThemeToggle (switch)", BlessThemeToggle, { mode: "switch" }],
  ["BlessThemeToggle (group)", BlessThemeToggle, { mode: "group" }],
  ["BlessToggle", BlessToggle, { label: "Pin" }],
  ["BlessToggleGroup", BlessToggleGroup, { label: "Choices" }],
] as const;

describe("Svelte 5 SSR contract (C4)", () => {
  it("keeps the lollipop series color when a caller sets the chart width", () => {
    const { body } = render(BlessLollipop, {
      props: { data: [{ label: "Episode", value: 12 }], style: "max-width: 560px" },
    });
    const figure = body.match(/<figure[^>]*>/)?.[0];
    expect(figure).toMatch(/max-width:\s*560px/);
    expect(figure).toMatch(/--_c:\s*var\(--bless-color-chart-1\)/);
  });

  for (const [name, Component, props] of cases) {
    it(`renders ${name} on the server without throwing`, () => {
      const out = render(Component as never, { props: props as never });
      expect(out.body).toBeTruthy();
      expect(out.body.length).toBeGreaterThan(10);
    });
  }
});

it("isolates Expression choices between server renders", () => {
  const link = render(BlessButton, {
    props: { href: "/draft", expression: "dialogue", expressionMotion: false },
  }).body;
  expect(link).toContain('href="/draft"');
  expect(link).toContain('data-bless-expression="dialogue"');
  expect(link).toContain('data-expression-motion="off"');
  const next = render(BlessButton, { props: {} }).body;
  expect(next).toContain('data-bless-expression="continuity"');
  expect(next).toContain('data-expression-motion="on"');
});
