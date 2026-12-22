<script module lang="ts">
  import type { BlessExpressionOptions } from "../runes/useExpression.svelte";
  export interface BlessContact {
    id: string;
    name: string;
    detail?: string;
    avatar?: string;
  }

  export interface BlessContactPickerLabels {
    title: string;
    search: string;
    recent: string;
    all: string;
    none: string;
    chosen: string;
    remove: string;
  }

  export interface BlessContactPickerProps extends BlessExpressionOptions {
    contacts: BlessContact[];
    recent?: string[];
    multiple?: boolean;
    chosen?: string[];
    labels?: Partial<BlessContactPickerLabels>;
    class?: string;
    [key: string]: unknown;
  }
</script>

<script lang="ts">
  import { useExpressionFrame } from "../runes/useExpression.svelte";
  import "@blessing-ui/core/styles/component-expressions.css";
  import { useLabelPack } from "../runes/useLabels.svelte";
  import BlessAvatar from "./BlessAvatar.svelte";
  import BlessChip from "./BlessChip.svelte";
  import "@blessing-ui/core/styles/components/BlessContactPicker.css";

  let {
    expression,
    expressionMotion,
    contacts,
    recent = [],
    multiple = true,
    chosen = $bindable<string[]>([]),
    labels,
    class: className = "",
    ...rest
  }: BlessContactPickerProps = $props();

  const expressionFrame = useExpressionFrame("panel", () => ({ expression, expressionMotion }));

  const pack = useLabelPack("BlessContactPicker");
  const text = $derived<BlessContactPickerLabels>({
    title: "People",
    search: "Search people",
    recent: "Recent",
    all: "All people",
    none: "Nobody matches the search.",
    chosen: "Chosen",
    remove: "Remove",
    ...(pack() as Partial<BlessContactPickerLabels>),
    ...labels,
  });

  const uid = $props.id();
  let query = $state("");

  const byId = $derived(new Map(contacts.map((c) => [c.id, c])));
  const sections = $derived.by(() => {
    const q = query.trim().toLowerCase();
    if (q) {
      const hits = contacts.filter((c) => `${c.name} ${c.detail ?? ""}`.toLowerCase().includes(q));
      return [{ key: "hits", title: "", list: hits }];
    }
    const recentList = recent.map((id) => byId.get(id)).filter((c): c is BlessContact => !!c);
    const restList = [...contacts].sort((a, b) => a.name.localeCompare(b.name));
    return [
      ...(recentList.length ? [{ key: "recent", title: text.recent, list: recentList }] : []),
      { key: "all", title: text.all, list: restList },
    ];
  });
  const count = $derived(sections.reduce((n, s) => n + s.list.length, 0));

  function on(id: string) {
    return chosen.includes(id);
  }

  function pick(id: string, checked: boolean) {
    if (!multiple) chosen = checked ? [id] : [];
    else chosen = checked ? [...chosen, id] : chosen.filter((x) => x !== id);
  }
</script>

<div
  class={["bless-contacts", className].filter(Boolean).join(" ")}
  role="group"
  aria-label={text.title}
  {...rest}
  {...expressionFrame()}
>
  {#if chosen.length}
    <div class="bless-contacts__chosen" aria-label={text.chosen} role="group">
      {#each chosen as id (id)}
        <BlessChip
          label={byId.get(id)?.name ?? id}
          size="sm"
          removable
          labels={{ remove: text.remove }}
          onremove={() => pick(id, false)}
        />
      {/each}
    </div>
  {/if}
  <input
    bind:value={query}
    class="bless-contacts__search"
    type="search"
    aria-label={text.search}
    placeholder={text.search}
  />
  <p class="bless-contacts__none" role="status">{count ? "" : text.none}</p>
  <div class="bless-contacts__scroll">
    {#each sections as s (s.key)}
      <fieldset class="bless-contacts__section">
        {#if s.title}
          <legend class="bless-contacts__title">{s.title}</legend>
        {/if}
        {#each s.list as c (`${s.key}-${c.id}`)}
          <label class="bless-contacts__row">
            <input
              type={multiple ? "checkbox" : "radio"}
              name={multiple ? undefined : `${uid}-contact`}
              checked={on(c.id)}
              onchange={(e) => pick(c.id, (e.currentTarget as HTMLInputElement).checked)}
            />
            <BlessAvatar name={c.name} src={c.avatar} alt="" size="sm" />
            <span class="bless-contacts__text">
              <span class="bless-contacts__name">{c.name}</span>
              {#if c.detail}
                <span class="bless-contacts__detail">{c.detail}</span>
              {/if}
            </span>
          </label>
        {/each}
      </fieldset>
    {/each}
  </div>
</div>
