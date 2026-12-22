<script module lang="ts">
  import type { BlessExpressionOptions } from "../runes/useExpression.svelte";
  import type { BlessOption } from "@blessing-ui/core/helpers/select";

  export interface BlessPickListLabels {
    source: string;
    target: string;
    moveSelected: (to: string) => string;
    moveAll: (to: string) => string;
    moved: (count: number, to: string) => string;
  }

  export interface BlessPickListProps<
    T extends string | number = string | number,
  > extends BlessExpressionOptions {
    rows?: number;
    labels?: Partial<BlessPickListLabels>;
    source?: BlessOption<T>[];
    target?: BlessOption<T>[];
    class?: string;
    [key: string]: unknown;
  }
</script>

<script lang="ts" generics="T extends string | number = string | number">
  import { useExpressionFrame } from "../runes/useExpression.svelte";
  import "@blessing-ui/core/styles/component-expressions.css";
  import { tick } from "svelte";
  import { useLabelPack } from "../runes/useLabels.svelte";
  import BlessButton from "./BlessButton.svelte";
  import BlessListbox from "./BlessListbox.svelte";
  import "@blessing-ui/core/styles/sr.css";
  import "@blessing-ui/core/styles/components/BlessPickList.css";

  let {
    expression,
    expressionMotion,
    rows = 6,
    labels,
    source = $bindable<BlessOption<T>[]>([]),
    target = $bindable<BlessOption<T>[]>([]),
    class: className = "",
    ...rest
  }: BlessPickListProps<T> = $props();

  const expressionFrame = useExpressionFrame("control", () => ({ expression, expressionMotion }));

  const pack = useLabelPack("BlessPickList");
  const text = $derived<BlessPickListLabels>({
    source: "Available",
    target: "Selected",
    moveSelected: (to: string) => `Move selected to ${to}`,
    moveAll: (to: string) => `Move all to ${to}`,
    moved: (n: number, to: string) => `Moved ${n} to ${to}`,
    ...(pack() as Partial<BlessPickListLabels>),
    ...labels,
  });

  let pickS = $state<T[]>([]);
  let pickT = $state<T[]>([]);
  let root = $state<HTMLElement | undefined>();
  let live = $state("");

  function transfer(from: "source" | "target", values: T[]) {
    let moving: BlessOption<T>[];
    if (from === "source") {
      moving = source.filter((o) => values.includes(o.value));
      source = source.filter((o) => !values.includes(o.value));
      target = [...target, ...moving];
    } else {
      moving = target.filter((o) => values.includes(o.value));
      target = target.filter((o) => !values.includes(o.value));
      source = [...source, ...moving];
    }
    pickS = [];
    pickT = [];
    const to = from === "source" ? text.target : text.source;
    live = text.moved(moving.length, to);
    tick().then(() =>
      root?.querySelectorAll<HTMLElement>("[role=listbox]")[from === "source" ? 1 : 0]?.focus(),
    );
  }
</script>

<div
  bind:this={root}
  class={["bless-picklist", className].filter(Boolean).join(" ")}
  {...rest}
  {...expressionFrame()}
>
  <div class="bless-picklist__col">
    <span class="bless-picklist__title">{text.source} · {source.length}</span>
    <BlessListbox bind:value={pickS} options={source} multiple {rows} label={text.source} />
  </div>
  <div class="bless-picklist__btns">
    <BlessButton
      size="sm"
      variant="outline"
      disabled={!pickS.length}
      aria-label={text.moveSelected(text.target)}
      onclick={() => transfer("source", pickS)}
    >
      <span class="bless-picklist__arrow" aria-hidden="true">›</span>
    </BlessButton>
    <BlessButton
      size="sm"
      variant="outline"
      disabled={!source.length}
      aria-label={text.moveAll(text.target)}
      onclick={() =>
        transfer(
          "source",
          source.map((o) => o.value),
        )}
    >
      <span class="bless-picklist__arrow" aria-hidden="true">»</span>
    </BlessButton>
    <BlessButton
      size="sm"
      variant="outline"
      disabled={!pickT.length}
      aria-label={text.moveSelected(text.source)}
      onclick={() => transfer("target", pickT)}
    >
      <span class="bless-picklist__arrow" aria-hidden="true">‹</span>
    </BlessButton>
    <BlessButton
      size="sm"
      variant="outline"
      disabled={!target.length}
      aria-label={text.moveAll(text.source)}
      onclick={() =>
        transfer(
          "target",
          target.map((o) => o.value),
        )}
    >
      <span class="bless-picklist__arrow" aria-hidden="true">«</span>
    </BlessButton>
  </div>
  <div class="bless-picklist__col">
    <span class="bless-picklist__title">{text.target} · {target.length}</span>
    <BlessListbox bind:value={pickT} options={target} multiple {rows} label={text.target} />
  </div>
  <span class="bless-picklist__live bless-sr" aria-live="polite">{live}</span>
</div>
