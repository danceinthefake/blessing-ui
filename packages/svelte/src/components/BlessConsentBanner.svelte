<script module lang="ts">
  import type { BlessExpressionOptions } from "../runes/useExpression.svelte";
  export interface BlessConsentCategory {
    key: string;
    label: string;
    description?: string;
    /** always on, for example the cookies that keep a person signed in */
    required?: boolean;
  }

  export interface BlessConsentBannerLabels {
    title: string;
    message: string;
    accept: string;
    reject: string;
    customize: string;
    save: string;
    policy: string;
    required: string;
  }

  export interface BlessConsentBannerProps extends BlessExpressionOptions {
    categories: BlessConsentCategory[];
    /** a `localStorage` key */
    persist?: string;
    position?: "fixed" | "static";
    policyHref?: string;
    consent?: Record<string, boolean> | undefined;
    labels?: Partial<BlessConsentBannerLabels>;
    class?: string;
    onchange?: (consent: Record<string, boolean>) => void;
    [key: string]: unknown;
  }
</script>

<script lang="ts">
  import { useExpressionFrame } from "../runes/useExpression.svelte";
  import "@blessing-ui/core/styles/component-expressions.css";
  import { untrack } from "svelte";
  import { readJson, writeJson } from "@blessing-ui/core/utils/storage";
  import { useLabelPack } from "../runes/useLabels.svelte";
  import BlessButton from "./BlessButton.svelte";
  import BlessSwitch from "./BlessSwitch.svelte";
  import "@blessing-ui/core/styles/components/BlessConsentBanner.css";
  import "@blessing-ui/core/styles/sr.css";

  let {
    expression,
    expressionMotion,
    categories,
    persist,
    position = "fixed",
    policyHref,
    consent = $bindable<Record<string, boolean> | undefined>(),
    labels,
    class: className = "",
    onchange,
    ...rest
  }: BlessConsentBannerProps = $props();

  const expressionFrame = useExpressionFrame("panel", () => ({ expression, expressionMotion }));

  const pack = useLabelPack("BlessConsentBanner");
  const text = $derived<BlessConsentBannerLabels>({
    title: "Cookies on this site",
    message: "We use some cookies to make the site work, and others only if you allow them.",
    accept: "Accept all",
    reject: "Only the needed ones",
    customize: "Choose",
    save: "Save my choice",
    policy: "Privacy policy",
    required: "Always on",
    ...(pack() as Partial<BlessConsentBannerLabels>),
    ...labels,
  });

  const uid = $props.id();
  // the saved choice is read once, when the banner mounts
  let ready = $state(untrack(() => !persist));
  let panelOpen = $state(false);
  let draft = $state<Record<string, boolean>>({});

  $effect(() => {
    if (persist && consent === undefined) {
      const saved = readJson<Record<string, boolean>>(persist);
      if (saved) consent = saved;
    }
    ready = true;
  });

  function all(on: boolean) {
    return Object.fromEntries(categories.map((c) => [c.key, c.required ? true : on]));
  }

  function choose(value: Record<string, boolean>) {
    consent = value;
    if (persist) writeJson(persist, value);
    onchange?.(value);
    panelOpen = false;
  }

  function save() {
    choose({
      ...draft,
      ...Object.fromEntries(categories.filter((c) => c.required).map((c) => [c.key, true])),
    });
  }

  function customize() {
    draft = { ...all(false), ...consent };
    panelOpen = true;
  }
</script>

{#if ready && consent === undefined}
  <section
    class={["bless-consent", `bless-consent--${position}`, className].filter(Boolean).join(" ")}
    aria-labelledby={`${uid}-title`}
    {...rest}
    {...expressionFrame()}
  >
    <div class="bless-consent__text">
      <p id={`${uid}-title`} class="bless-consent__title">{text.title}</p>
      <p class="bless-consent__message">
        {text.message}
        {#if policyHref}
          <a href={policyHref}>{text.policy}</a>
        {/if}
      </p>
    </div>
    {#if panelOpen}
      <fieldset class="bless-consent__panel">
        <legend class="bless-sr">{text.customize}</legend>
        {#each categories as c (c.key)}
          <div class="bless-consent__cat">
            <BlessSwitch
              checked={c.required || draft[c.key]}
              disabled={c.required}
              onchange={(e: Event) =>
                (draft = {
                  ...draft,
                  [c.key]: (e.currentTarget as HTMLInputElement).checked,
                })}
            >
              {c.label}{#if c.required}{" · "}{text.required}{/if}
            </BlessSwitch>
            {#if c.description}
              <p class="bless-consent__desc">{c.description}</p>
            {/if}
          </div>
        {/each}
      </fieldset>
    {/if}
    <div class="bless-consent__actions">
      {#if panelOpen}
        <BlessButton size="sm" onclick={save}>{text.save}</BlessButton>
      {:else}
        <BlessButton size="sm" variant="outline" onclick={customize}>{text.customize}</BlessButton>
      {/if}
      <BlessButton size="sm" variant="outline" onclick={() => choose(all(false))}>
        {text.reject}
      </BlessButton>
      <BlessButton size="sm" onclick={() => choose(all(true))}>{text.accept}</BlessButton>
    </div>
  </section>
{/if}
