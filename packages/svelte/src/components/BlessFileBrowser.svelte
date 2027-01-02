<script module lang="ts">
  import type { BlessExpressionOptions } from "../runes/useExpression.svelte";
  export interface BlessFileItem {
    id: string;
    name: string;
    folder?: boolean;
    /** in bytes */
    size?: number;
    /** a date as text or milliseconds since 1970 */
    modified?: string | number;
  }

  export interface BlessFileBrowserLabels {
    path: string;
    view: string;
    grid: string;
    list: string;
    name: string;
    modified: string;
    size: string;
    folder: string;
    empty: string;
    items: (n: number) => string;
  }

  export interface BlessFileBrowserProps extends BlessExpressionOptions {
    items: BlessFileItem[];
    /** the folders from the top down to this one; the last is the current folder */
    path?: { id: string; label: string }[];
    view?: "grid" | "list";
    locale?: string;
    labels?: Partial<BlessFileBrowserLabels>;
    class?: string;
    onopen?: (item: BlessFileItem) => void;
    onnavigate?: (id: string) => void;
    onchange?: (view: "grid" | "list") => void;
    [key: string]: unknown;
  }
</script>

<script lang="ts">
  import { useExpressionFrame } from "../runes/useExpression.svelte";
  import "@blessing-ui/core/styles/component-expressions.css";
  import { tick } from "svelte";
  import { useLabelPack } from "../runes/useLabels.svelte";
  import "@blessing-ui/core/styles/components/BlessFileBrowser.css";

  let {
    expression,
    expressionMotion,
    items,
    path = [],
    view = $bindable<"grid" | "list">("grid"),
    locale = "en",
    labels,
    class: className = "",
    onopen,
    onnavigate,
    onchange,
    ...rest
  }: BlessFileBrowserProps = $props();

  const expressionFrame = useExpressionFrame("panel", () => ({ expression, expressionMotion }));

  const pack = useLabelPack("BlessFileBrowser");
  const text = $derived<BlessFileBrowserLabels>({
    path: "Folder path",
    view: "View",
    grid: "Grid",
    list: "List",
    name: "Name",
    modified: "Modified",
    size: "Size",
    folder: "Folder",
    empty: "This folder is empty.",
    items: (n: number) => (n === 1 ? "1 item" : `${n} items`),
    ...(pack() as Partial<BlessFileBrowserLabels>),
    ...labels,
  });

  const sorted = $derived(
    [...items].sort(
      (a, b) =>
        Number(!!b.folder) - Number(!!a.folder) ||
        a.name.localeCompare(b.name, locale, { numeric: true }),
    ),
  );

  const dateFmt = $derived(
    new Intl.DateTimeFormat(locale, { dateStyle: "medium", timeZone: "UTC" }),
  );

  function ext(n: string): string {
    return n.includes(".") ? n.split(".").pop()!.slice(0, 4).toUpperCase() : "";
  }

  function size(b?: number): string {
    if (b == null) return "";
    const units = ["byte", "kilobyte", "megabyte", "gigabyte"] as const;
    let val = b;
    let i = 0;
    while (val >= 1000 && i < units.length - 1) {
      val /= 1000;
      i++;
    }
    return new Intl.NumberFormat(locale, {
      style: "unit",
      unit: units[i],
      unitDisplay: "short",
      maximumFractionDigits: i ? 1 : 0,
    }).format(val);
  }

  function when(m?: string | number): string {
    return m == null ? "" : dateFmt.format(new Date(m));
  }

  let root = $state<HTMLElement | undefined>();
  let held = false;

  // read inside the arrays, because an app can change them in place
  const shown = () => [sorted, path.map((p) => p.id)];

  $effect.pre(() => {
    shown();
    held = !!root?.contains(document.activeElement);
  });

  $effect(() => {
    shown();
    if (!held) return;
    held = false;
    tick().then(() => {
      // only a lost focus moves: the app can put it in another place
      if (document.activeElement !== document.body) return;
      const next = root?.querySelector<HTMLElement>(".bless-files__tile, tbody button");
      (next ?? root?.querySelector<HTMLElement>('[aria-current="page"]'))?.focus();
    });
  });

  function setView(next: "grid" | "list") {
    view = next;
    onchange?.(next);
  }
</script>

<div
  bind:this={root}
  class={["bless-files", className].filter(Boolean).join(" ")}
  {...rest}
  {...expressionFrame()}
>
  <div class="bless-files__bar">
    <nav aria-label={text.path} class="bless-files__path">
      <ol role="list">
        {#each path as p, i (p.id)}
          <li>
            {#if i === path.length - 1}
              <span aria-current="page" tabindex="-1">{p.label}</span>
            {:else}
              <button type="button" onclick={() => onnavigate?.(p.id)}>{p.label}</button>
            {/if}
          </li>
        {/each}
      </ol>
    </nav>
    <div class="bless-files__views" role="group" aria-label={text.view}>
      <button type="button" aria-pressed={view === "grid"} onclick={() => setView("grid")}>
        <span aria-hidden="true">▦</span>
        {text.grid}
      </button>
      <button type="button" aria-pressed={view === "list"} onclick={() => setView("list")}>
        <span aria-hidden="true">☰</span>
        {text.list}
      </button>
    </div>
  </div>
  <p class="bless-files__count">{items.length ? text.items(items.length) : text.empty}</p>
  {#if view === "grid"}
    <ul class="bless-files__grid" role="list">
      {#each sorted as f (f.id)}
        <li>
          <button type="button" class="bless-files__tile" onclick={() => onopen?.(f)}>
            <svg viewBox="0 0 48 40" class="bless-files__icon" aria-hidden="true">
              {#if f.folder}
                <path d="M2 6h16l4 5h24v27H2z" class="is-folder" />
              {:else}
                <path d="M10 1h20l9 9v29H10z" class="is-file" />
                <text x="24.5" y="30" text-anchor="middle">{ext(f.name)}</text>
              {/if}
            </svg>
            <span class="bless-files__name">{f.name}</span>
            <span class="bless-files__meta">{f.folder ? text.folder : size(f.size)}</span>
          </button>
        </li>
      {/each}
    </ul>
  {:else if items.length}
    <table class="bless-files__table">
      <thead>
        <tr>
          <th scope="col">{text.name}</th>
          <th scope="col">{text.modified}</th>
          <th scope="col" class="is-num">{text.size}</th>
        </tr>
      </thead>
      <tbody>
        {#each sorted as f (f.id)}
          <tr>
            <th scope="row">
              <button type="button" onclick={() => onopen?.(f)}>
                <span aria-hidden="true" class="bless-files__mark">{f.folder ? "▸" : "·"}</span>
                {f.name}
              </button>
            </th>
            <td>{when(f.modified)}</td>
            <td class="is-num">{f.folder ? text.folder : size(f.size)}</td>
          </tr>
        {/each}
      </tbody>
    </table>
  {/if}
</div>
