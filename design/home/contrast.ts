export type Sample = {
  label: string;
  ink: string;
  surface: string;
  ratio: number;
  minimum: number;
};

const blockFields = [
  [".manuscript p", "Manuscript"],
  [".byline span", "Revision"],
  [".bless-diff__minus", "Removed count"],
  [".bless-diff__cell--del", "Original line"],
  [".bless-diff__cell--add", "Suggested line"],
  [".changed td:last-child", "Corrected hours"],
  [".bless-approval__label span", "Note label"],
  [".review .hint", "Recipient notice"],
  [".bless-approval__field", "Note"],
  [".bless-approval__note", "Submitted note"],
  ["[role=status]", "Status"],
  [".bless-button--solid", "Primary action"],
  [".bless-button--outline", "Secondary action"],
  [".restart", "Review again"],
  [".submission strong", "Sender"],
  [".submission dd", "Submission count"],
  [".editor select, .submission select", "Scenario"],
] as const;

// These panels use solid fills. Composite translucent layers in paint order.
export function sampleContrast(
  root: HTMLElement,
  fields: readonly (readonly [string, string])[] = blockFields,
): Sample[] {
  const ctx = document
    .createElement("canvas")
    .getContext("2d", { willReadFrequently: true })!;
  const samples: Sample[] = [];
  function color(layers: string[]) {
    ctx.clearRect(0, 0, 1, 1);
    for (const layer of layers) {
      ctx.fillStyle = layer;
      ctx.fillRect(0, 0, 1, 1);
    }
    return (
      "#" +
      Array.from(ctx.getImageData(0, 0, 1, 1).data.slice(0, 3), (n) =>
        n.toString(16).padStart(2, "0"),
      ).join("")
    );
  }
  function record(
    label: string,
    paint: string,
    base: string[],
    minimum = 4.5,
    adjacent = base,
  ) {
    const ink = color([...base, paint]);
    const surface = color(adjacent);
    const a = luminance(ink),
      b = luminance(surface);
    samples.push({
      label,
      ink,
      surface,
      minimum,
      ratio: (Math.max(a, b) + 0.05) / (Math.min(a, b) + 0.05),
    });
  }
  for (const [selector, label] of fields) {
    const el = root.querySelector(selector);
    if (!el) continue;
    const style = getComputedStyle(el);
    const outer = backgrounds(el.parentElement);
    const base = [...outer, style.backgroundColor];
    record(label, style.color, base);
    if (el.matches("textarea[placeholder]"))
      record("Note prompt", getComputedStyle(el, "::placeholder").color, base);
    if (el.matches("textarea,select,.bless-button--outline,.modes button"))
      record(label + " edge", style.borderTopColor, base, 3, outer);
    if (el.matches(".bless-button--solid"))
      record("Primary fill", style.backgroundColor, outer, 3);
  }
  const focus = root.querySelector(":focus-visible");
  if (focus) {
    const style = getComputedStyle(focus);
    const base = backgrounds(
      style.outlineOffset.startsWith("-") ? focus : focus.parentElement,
    );
    record(
      "Keyboard focus",
      style.outlineStyle === "none" ? "transparent" : style.outlineColor,
      base,
      3,
    );
  }
  return samples.sort((a, b) => a.ratio / a.minimum - b.ratio / b.minimum);
}

function backgrounds(el: Element | null) {
  const layers: string[] = [];
  for (let node = el; node; node = node.parentElement)
    layers.unshift(getComputedStyle(node).backgroundColor);
  return layers;
}
function luminance(hex: string) {
  const [r, g, b] = hex
    .slice(1)
    .match(/../g)!
    .map((n) => parseInt(n, 16) / 255)
    .map((c) => (c <= 0.04045 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4));
  return 0.2126 * r! + 0.7152 * g! + 0.0722 * b!;
}
