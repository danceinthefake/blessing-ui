<script module lang="ts">
  import type { BlessExpressionOptions } from "../runes/useExpression.svelte";
  export type BlessBodyPart =
    | "head"
    | "neck"
    | "chest"
    | "belly"
    | "pelvis"
    | "rightArm"
    | "leftArm"
    | "rightHand"
    | "leftHand"
    | "rightLeg"
    | "leftLeg"
    | "rightFoot"
    | "leftFoot";

  export type BlessBodyMapLabels = Record<BlessBodyPart, string> & {
    title: string;
    chosen: (parts: string) => string;
    none: string;
  };

  export interface BlessBodyMapProps extends BlessExpressionOptions {
    /** the parts the person points at */
    value?: BlessBodyPart[];
    labels?: Partial<BlessBodyMapLabels>;
    onchange?: (value: BlessBodyPart[]) => void;
    class?: string;
    [key: string]: unknown;
  }
</script>

<script lang="ts">
  import { useExpressionFrame } from "../runes/useExpression.svelte";
  import "@blessing-ui/core/styles/component-expressions.css";
  import { useLabelPack } from "../runes/useLabels.svelte";
  import "@blessing-ui/core/styles/components/BlessBodyMap.css";

  // Front view: the right side of the person is on the left of the picture.
  const SHAPES: { part: BlessBodyPart; d: string }[] = [
    { part: "head", d: "M100 8a22 26 0 1 1 0 52a22 26 0 1 1 0-52z" },
    { part: "neck", d: "M90 60h20v14h-20z" },
    { part: "chest", d: "M64 76h72l-4 62h-64z" },
    { part: "belly", d: "M68 140h64l-2 46h-60z" },
    { part: "pelvis", d: "M68 188h64l6 34h-76z" },
    { part: "rightArm", d: "M44 80h18l-6 120h-16z" },
    { part: "leftArm", d: "M138 80h18l4 120h-16z" },
    { part: "rightHand", d: "M38 204h18v26h-18z" },
    { part: "leftHand", d: "M144 204h18v26h-18z" },
    { part: "rightLeg", d: "M64 224h32l-4 150h-22z" },
    { part: "leftLeg", d: "M104 224h32l-6 150h-22z" },
    { part: "rightFoot", d: "M62 376h30v14h-36z" },
    { part: "leftFoot", d: "M108 376h30l6 14h-36z" },
  ];

  let {
    expression,
    expressionMotion,
    value = $bindable<BlessBodyPart[]>([]),
    labels,
    onchange,
    class: className = "",
    ...rest
  }: BlessBodyMapProps = $props();

  const expressionFrame = useExpressionFrame("panel", () => ({ expression, expressionMotion }));

  const pack = useLabelPack("BlessBodyMap");
  const text = $derived<BlessBodyMapLabels>({
    title: "Where does it hurt?",
    head: "Head",
    neck: "Neck",
    chest: "Chest",
    belly: "Belly",
    pelvis: "Hips",
    rightArm: "Right arm",
    leftArm: "Left arm",
    rightHand: "Right hand",
    leftHand: "Left hand",
    rightLeg: "Right leg",
    leftLeg: "Left leg",
    rightFoot: "Right foot",
    leftFoot: "Left foot",
    chosen: (p: string) => `Chosen: ${p}`,
    none: "Nothing chosen yet.",
    ...(pack() as Partial<BlessBodyMapLabels>),
    ...labels,
  });

  const on = (p: BlessBodyPart) => value.includes(p);

  function flip(p: BlessBodyPart) {
    const next = on(p) ? value.filter((x) => x !== p) : [...value, p];
    value = next;
    onchange?.(next);
  }

  function onKey(e: KeyboardEvent, p: BlessBodyPart) {
    if (e.key !== " " && e.key !== "Enter") return;
    e.preventDefault();
    flip(p);
  }

  const chosenText = $derived(
    value.length ? text.chosen(value.map((p) => text[p]).join(", ")) : text.none,
  );
</script>

<figure
  class={["bless-body", className].filter(Boolean).join(" ")}
  {...rest}
  {...expressionFrame()}
>
  <svg viewBox="0 0 200 400" class="bless-body__svg" role="group" aria-label={text.title}>
    {#each SHAPES as s (s.part)}
      <path
        d={s.d}
        class={["bless-body__part", on(s.part) ? "is-on" : ""].filter(Boolean).join(" ")}
        role="checkbox"
        tabindex="0"
        aria-checked={on(s.part)}
        aria-label={text[s.part]}
        onclick={() => flip(s.part)}
        onkeydown={(e) => onKey(e, s.part)}
      >
        <title>{text[s.part]}</title>
      </path>
    {/each}
  </svg>
  <figcaption class="bless-body__chosen" aria-live="polite">{chosenText}</figcaption>
</figure>
