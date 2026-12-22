<script lang="ts">
  import { provideExpression, type BlessExpressionOptions } from "blessing-ui";
  import { tick } from "svelte";

  import {
    BlessButton,
    BlessField,
    BlessInput,
    BlessInputTags,
    BlessRadio,
    BlessRadioGroup,
    BlessStepper,
    BlessText,
    blessPalettes,
    useTheme,
    type BlessPalette,
  } from "blessing-ui";
  import { mockOnboardingApi } from "./api";

  let { expression, expressionMotion }: BlessExpressionOptions = $props();
  provideExpression(() => ({ expression, expressionMotion }));

  const steps = [
    { label: "Workspace", description: "Name it" },
    { label: "Team", description: "Invite people" },
    { label: "Look", description: "Pick a palette" },
  ];
  let step = $state(0);
  let form = $state({ name: "", invites: [] as string[], palette: "megumi" as BlessPalette });
  let done = $state(false);
  let creating = $state(false);
  async function create() {
    if (creating) return;
    creating = true;
    await mockOnboardingApi.create({ ...form, invites: [...form.invites] });
    creating = false;
    done = true;
  }
  const theme = useTheme();
  // the finished screen replaces the stepper (and the button that had focus): move focus to it
  let doneHead = $state<{ focus(): void }>();
  let watching = false;
  $effect(() => {
    const d = done;
    if (!watching) return void (watching = true);
    if (d) tick().then(() => doneHead?.focus());
  });
  const cap = (s: string) => s[0].toUpperCase() + s.slice(1);
  // in an app this would navigate; here it starts over — either way focus follows to the new screen
  let welcome = $state<{ focus(): void }>();
  function restart() {
    done = false;
    step = 0;
    tick().then(() => welcome?.focus());
  }
</script>

<div class="onboard">
  {#if !done}
    <BlessText
      bind:this={welcome}
      as="h1"
      size="lg"
      weight="light"
      tabindex="-1"
      class="onboard__head"
    >
      Welcome
    </BlessText><BlessText as="p" size="sm" muted class="onboard__lead">
      Three quick things and you're in.
    </BlessText><BlessStepper bind:current={step} {steps} aria-busy={creating} onfinish={create}>
      {#snippet children({ index })}
        {#if index === 0}
          <BlessField label="Workspace name" description="You can change this later.">
            <BlessInput bind:value={form.name} placeholder="Blessing Software" />
          </BlessField>
        {:else if index === 1}
          <BlessField
            label="Invite by email"
            description="Press Enter or type a comma after each address."
          >
            <BlessInputTags bind:value={form.invites} placeholder="eriri@example.com" />
          </BlessField>
        {:else}
          <BlessRadioGroup
            bind:value={form.palette}
            label="Palette"
            onchange={(p) => theme.setPalette(p as BlessPalette)}
          >
            {#each blessPalettes as p (p.name)}
              <BlessRadio value={p.name}>
                <span class="onboard__chip" style:background={p.color} aria-hidden="true"></span>
                {cap(p.name)}
              </BlessRadio>
            {/each}
          </BlessRadioGroup>
        {/if}
      {/snippet}
    </BlessStepper>
  {:else}
    <div class="onboard__done">
      <BlessText
        bind:this={doneHead}
        as="h1"
        size="lg"
        weight="light"
        tabindex="-1"
        class="onboard__head"
      >
        You're set, {form.name || "friend"}.
      </BlessText>
      <BlessText as="p" size="sm" muted>
        {form.invites.length} invite{form.invites.length === 1 ? "" : "s"} sent · palette
        {cap(form.palette)}
      </BlessText>
      <BlessButton onclick={restart}>Open workspace</BlessButton>
    </div>
  {/if}
</div>

<style>
  :global(.onboard__head) {
    font-family: var(--bless-font-serif);
    font-weight: 400;
    letter-spacing: -0.015em;
  }
  :global(.onboard__head:focus) {
    outline: none;
  }
  .onboard__chip {
    display: inline-block;
    width: 12px;
    height: 12px;
    border-radius: var(--bless-petal);
    margin-inline-end: var(--bless-space-2);
    vertical-align: -1px;
  }
  .onboard {
    max-width: 520px;
    margin: var(--bless-space-8) auto;
    padding: var(--bless-space-8) var(--bless-space-6);
    border-radius: var(--bless-radius);
    background: var(--bless-color-surface);
    box-shadow: var(--bless-shadow-sm);
  }
  :global(.onboard__lead) {
    margin-bottom: var(--bless-space-6);
  }
  .onboard :global(.bless-stepper__panel) {
    min-height: 120px;
    padding: var(--bless-space-6) 0;
  }
  .onboard__done {
    display: grid;
    gap: var(--bless-space-4);
    justify-items: start;
  }
</style>
