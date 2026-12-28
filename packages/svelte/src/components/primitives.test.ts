import { createRawSnippet } from "svelte";
import { fireEvent, render } from "@testing-library/svelte";
import { afterEach, describe, expect, it, vi } from "vitest";
import BlessBadge from "./BlessBadge.svelte";
import BlessButton from "./BlessButton.svelte";
import BlessDash from "./BlessDash.svelte";
import BlessIcon from "./BlessIcon.svelte";
import BlessLink from "./BlessLink.svelte";
import BlessSeparator from "./BlessSeparator.svelte";
import BlessSkew from "./BlessSkew.svelte";
import BlessSpinner from "./BlessSpinner.svelte";
import BlessText from "./BlessText.svelte";
import BlessThemeToggle from "./BlessThemeToggle.svelte";
import BlessToggle from "./BlessToggle.svelte";
import { resetThemeState } from "../runes/useTheme.svelte";

const textSnippet = (t: string) =>
  createRawSnippet(() => ({
    render: () => `<span>${t}</span>`,
  }));

afterEach(() => {
  resetThemeState();
  document.documentElement.removeAttribute("data-theme");
  localStorage.clear();
});

describe("Svelte 5 foundational primitives (C4)", () => {
  it("BlessSkew renders tag and counter-skew inner wrapper", () => {
    const { container } = render(BlessSkew, {
      props: { as: "div", color: "accent", label: true, children: textSnippet("Tag") },
    });
    const root = container.firstElementChild as HTMLElement;
    expect(root.tagName).toBe("DIV");
    expect(root.classList.contains("bless-skew--accent")).toBe(true);
    expect(root.classList.contains("bless-skew--label")).toBe(true);
    expect(root.querySelector(".bless-skew__inner")?.textContent).toBe("Tag");
  });

  it("BlessButton handles click, disabled, loading, and href anchor mode", async () => {
    const onclick = vi.fn();
    const { container, rerender } = render(BlessButton, {
      props: { variant: "outline", color: "accent", onclick, children: textSnippet("Save") },
    });
    const btn = container.querySelector("button")!;
    expect(btn.classList.contains("bless-button--outline")).toBe(true);
    await fireEvent.click(btn);
    expect(onclick).toHaveBeenCalledTimes(1);

    await rerender({
      variant: "outline",
      color: "accent",
      loading: true,
      onclick,
      children: textSnippet("Save"),
    });
    expect(btn.getAttribute("aria-busy")).toBe("true");
    expect(btn.querySelector(".bless-spinner")).not.toBeNull();
    await fireEvent.click(btn);
    expect(onclick).toHaveBeenCalledTimes(1);

    const anchor = render(BlessButton, {
      props: { href: "/docs", disabled: true, children: textSnippet("Docs") },
    });
    const a = anchor.container.querySelector("a")!;
    expect(a.getAttribute("href")).toBe("/docs");
    expect(a.getAttribute("aria-disabled")).toBe("true");
    expect(a.getAttribute("tabindex")).toBe("-1");
  });

  it.each([undefined, "#receipt"])(
    "ignores a press begun while loading (href %s)",
    async (href) => {
      const onclick = vi.fn((event: MouseEvent) => event.preventDefault());
      const onpointerdown = vi.fn();
      const props = {
        href,
        loading: true,
        onclick,
        onpointerdown,
        children: textSnippet("Check"),
      };
      const { container, rerender } = render(BlessButton, { props });
      const button = container.firstElementChild as HTMLElement;
      const pointer = { pointerId: 7, pointerType: "touch", isPrimary: true };
      await fireEvent.pointerDown(button, pointer);
      await rerender({ ...props, loading: false });
      expect(onpointerdown).toHaveBeenCalledOnce();

      // Keyboard and programmatic activations are independent of the held pointer.
      await fireEvent.click(button, { detail: 0 });
      expect(onclick).toHaveBeenCalledOnce();
      // Moving to a mouse must not authorize the original touch.
      await fireEvent.pointerDown(button, { pointerId: 1, pointerType: "mouse" });
      const release = new PointerEvent("click", {
        ...pointer,
        bubbles: true,
        cancelable: true,
        detail: 1,
      });
      await fireEvent(button, release);
      expect(release.defaultPrevented).toBe(true);
      expect(onclick).toHaveBeenCalledOnce();

      await fireEvent.pointerDown(button, pointer);
      await fireEvent.click(button, { detail: 1 });
      expect(onclick).toHaveBeenCalledTimes(2);
    },
  );

  it("blocks a press on the label of a native disabled button even after it becomes enabled", async () => {
    const onclick = vi.fn();
    const onpointerdowncapture = vi.fn();
    const props = {
      disabled: true,
      onclick,
      onpointerdowncapture,
      children: textSnippet("Retry reply"),
    };
    const { container, rerender } = render(BlessButton, { props });
    const label = container.querySelector("button .bless-skew__inner")!;
    const pointer = { pointerId: 1, pointerType: "mouse" };
    await fireEvent.pointerDown(label, pointer);
    expect(onpointerdowncapture).toHaveBeenCalledOnce();
    await rerender({ ...props, disabled: false });
    await fireEvent.click(label, { detail: 1 });
    expect(onclick).not.toHaveBeenCalled();

    await fireEvent.pointerDown(label, pointer);
    await fireEvent.click(label, { detail: 1 });
    expect(onclick).toHaveBeenCalledOnce();
  });

  it("handles clicks without pointer IDs and recovers after cancellation", async () => {
    const onclick = vi.fn();
    const props = { href: "#receipt", disabled: true, onclick };
    const { container, rerender } = render(BlessButton, { props });
    const link = container.querySelector("a")!;
    await fireEvent.pointerDown(link);
    await rerender({ ...props, disabled: false });
    const click = new MouseEvent("click", { bubbles: true, cancelable: true, detail: 1 });
    await fireEvent(link, click);
    expect(click.defaultPrevented).toBe(true);
    expect(onclick).not.toHaveBeenCalled();

    await rerender(props);
    await fireEvent.pointerDown(link);
    await fireEvent.pointerCancel(link);
    await rerender({ ...props, disabled: false });
    await fireEvent.pointerDown(link);
    await fireEvent.click(link, { detail: 1 });
    expect(onclick).toHaveBeenCalledOnce();
  });

  it("BlessBadge renders default NEW! and custom children", () => {
    const def = render(BlessBadge);
    expect(def.container.textContent?.trim()).toBe("NEW!");
    const custom = render(BlessBadge, {
      props: { color: "success", variant: "solid", scaled: true, children: textSnippet("Live") },
    });
    const el = custom.container.firstElementChild as HTMLElement;
    expect(el.classList.contains("bless-badge--success")).toBe(true);
    expect(el.classList.contains("bless-badge--solid")).toBe(true);
    expect(el.classList.contains("bless-badge--scaled")).toBe(true);
    expect(el.textContent?.trim()).toBe("Live");
  });

  it("BlessDash and BlessSeparator render semantic attributes", () => {
    const dash = render(BlessDash, { props: { color: "accent" } });
    expect(dash.container.firstElementChild?.classList.contains("bless-dash--accent")).toBe(true);

    const hr = render(BlessSeparator);
    expect(hr.container.querySelector("hr.bless-separator--horizontal")).not.toBeNull();

    const labelled = render(BlessSeparator, { props: { label: "OR" } });
    expect(labelled.container.querySelector(".bless-separator__label")?.textContent).toBe("OR");

    const vertical = render(BlessSeparator, { props: { orientation: "vertical" } });
    const vEl = vertical.container.firstElementChild!;
    expect(vEl.getAttribute("role")).toBe("separator");
    expect(vEl.getAttribute("aria-orientation")).toBe("vertical");
  });

  it("BlessIcon renders built-in SVG path and accessible role", () => {
    const { container } = render(BlessIcon, { props: { name: "sun", size: "lg", label: "Light" } });
    const span = container.firstElementChild as HTMLElement;
    expect(span.getAttribute("role")).toBe("img");
    expect(span.getAttribute("aria-label")).toBe("Light");
    expect(span.querySelector("svg path")).not.toBeNull();
  });

  it("BlessText renders tag and typography modifier classes", () => {
    const { container } = render(BlessText, {
      props: {
        as: "p",
        size: "lg",
        weight: "bold",
        color: "accent",
        uppercase: true,
        children: textSnippet("Hello"),
      },
    });
    const p = container.querySelector("p")!;
    expect(p.classList.contains("bless-text--lg")).toBe(true);
    expect(p.classList.contains("bless-text--w-bold")).toBe(true);
    expect(p.classList.contains("bless-text--c-accent")).toBe(true);
    expect(p.classList.contains("bless-text--upper")).toBe(true);
  });

  it("BlessLink marks external links with rel=noopener and screen-reader hint", () => {
    const { container } = render(BlessLink, {
      props: { href: "https://example.com", external: true, children: textSnippet("Site") },
    });
    const a = container.querySelector("a")!;
    expect(a.getAttribute("target")).toBe("_blank");
    expect(a.getAttribute("rel")).toBe("noopener");
    expect(a.querySelector(".bless-sr")?.textContent).toContain("opens in a new tab");
  });

  it("BlessSpinner switches between status role and decorative hidden", () => {
    const status = render(BlessSpinner, { props: { label: "Busy" } });
    expect(status.container.firstElementChild?.getAttribute("role")).toBe("status");
    const deco = render(BlessSpinner, { props: { label: "" } });
    expect(deco.container.firstElementChild?.getAttribute("aria-hidden")).toBe("true");
  });

  it("BlessToggle toggles pressed state and calls onchange", async () => {
    const onchange = vi.fn();
    const { container } = render(BlessToggle, {
      props: { label: "Pin", onchange, children: textSnippet("Pin") },
    });
    const btn = container.querySelector("button")!;
    expect(btn.getAttribute("aria-pressed")).toBe("false");
    await fireEvent.click(btn);
    expect(btn.getAttribute("aria-pressed")).toBe("true");
    expect(onchange).toHaveBeenCalledWith(true);
  });

  it("BlessThemeToggle switches light and dark theme on click", async () => {
    const { container } = render(BlessThemeToggle);
    const btn = container.querySelector("button")!;
    expect(btn.classList.contains("bless-theme-toggle")).toBe(true);
    await fireEvent.click(btn);
    expect(document.documentElement.getAttribute("data-theme")).toBe("dark");
    await fireEvent.click(btn);
    expect(document.documentElement.getAttribute("data-theme")).toBe("light");
  });
});
