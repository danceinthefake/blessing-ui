<script lang="ts">
  import { onMount } from "svelte";
  import Coast from "./Coast.svelte";
  import BlessExcerpt from "../../packages/svelte/src/components/BlessExcerpt.svelte";
  import {
    provideExpression,
    blessExpressions,
    type BlessExpression,
  } from "../../packages/svelte/src/runes/useExpression.svelte";
  import "./excerpt.css";
  import { examples } from "./passages";
  let {
    motion,
    height,
    reader,
    topic = $bindable(),
    expanded = $bindable(),
    expression = $bindable(),
  }: {
    motion: boolean;
    height: string;
    reader: boolean;
    topic: number;
    expanded: boolean[];
    expression: BlessExpression;
  } = $props();
  const fields = [
    [
      "maxHeight",
      "11rem",
      "Sets the collapsed height. Use a CSS length. Short passages normally need no controls.",
    ],
    ["open", "false", "Bind this boolean to read or change the inline expansion state."],
    [
      "reader",
      "true",
      "Offers a dialog when controls are visible. Set false to keep reading on the page.",
    ],
    ["readerSize", "lg", "Choose md, lg or full for the dialog width."],
    ["readerTitle", "title", "Names the dialog. Without either title the default is Full content."],
    [
      "title, subtitle, code",
      "Unset",
      "Supply a nameplate, a metadata line and an optional reader code.",
    ],
    ["tone", "accent", "Choose accent or ink for the nameplate."],
    [
      "alwaysControls",
      "false",
      "Force the controls and collapsed fade even when the passage fits.",
    ],
    [
      "labels",
      "English defaults",
      "Translate expand, collapse, openReader, closeReader and readerTitle.",
    ],
    [
      "children, headerActions",
      "Unset",
      "Pass the passage and optional header actions as snippets.",
    ],
    [
      "expression, expressionMotion",
      "Inherited",
      "Development preview only. Override the local treatment and cue independently.",
    ],
  ];
  let title: HTMLHeadingElement;
  let copied = $state("");
  const example = $derived(examples[topic]);
  const code = $derived(
    `<script lang="ts">
  import { BlessExcerpt } from "blessing-ui";

  let open = $state(${expanded[topic]});
</` +
      `script>

<BlessExcerpt
  title="${example.title}"
  subtitle="${example.subtitle}"
  maxHeight="${height}"
  reader={${reader}}
  bind:open
>
${example.paragraphs.map((p) => "  <p>" + p + "</p>").join("\n")}
</BlessExcerpt>`,
  );
  provideExpression(() => ({ expression, expressionMotion: motion }));
  onMount(() => {
    document.title = "Excerpt · Blessing UI";
    title.focus({ preventScroll: true });
    return () => {
      document.title = "Blessing UI · Homepage studies";
    };
  });
  async function copy() {
    const snapshot = code;
    try {
      await navigator.clipboard.writeText(snapshot);
      copied = snapshot;
    } catch {
      copied = "failed";
    }
  }
</script>

<main class="lesson">
  <a class="guide-link" href="#components">← Components</a>
  <div class="lesson-head">
    <div>
      <div class="eyebrow"><i></i>Reading · BlessExcerpt</div>
      <h1 tabindex="-1" bind:this={title}>Excerpt<em>.</em></h1>
      <p>Let readers sample a long passage, then choose how to finish it.</p>
    </div>
    <div class="scene"><Coast /></div>
  </div>
  <div class="workshop">
    <section class="brief">
      <div class="eyebrow">01 / Try it</div>
      <h2>One more paragraph?</h2>
      <div class="choices" role="group" aria-label="Example">
        {#each examples as item, i}<button
            aria-pressed={topic === i}
            onclick={() => {
              topic = i;
              copied = "";
            }}
          >
            {item.label}
          </button>{/each}
      </div>
      <p>{example.prompt}</p>
      <p>
        {#if reader}
          {#if !expanded[topic]}Choose <strong>Expand full</strong>.{/if}
          Try <strong>Open reader</strong>. Press Escape to return.
        {:else}
          Choose <strong>{expanded[topic] ? "Collapse" : "Expand full"}</strong> to change how much you
          see. Enable the focused reader in the playground to try the dialog.
        {/if}
      </p>
      <label>
        Expression<select bind:value={expression}>
          {#each blessExpressions as option}<option value={option}>{option}</option>{/each}
        </select>
      </label>
      <a class="guide-link" href="#playground">Customize in playground →</a>
    </section>
    <section class="paper" aria-label="Live example">
      <BlessExcerpt
        title={example.title}
        subtitle={example.subtitle}
        maxHeight={height}
        {reader}
        bind:open={expanded[topic]}
      >
        <div class="passage">
          {#each example.paragraphs as paragraph}<p>{paragraph}</p>{/each}
        </div>
      </BlessExcerpt>
      <p role="status">
        <code>open = {expanded[topic]}</code>
        {expanded[topic] ? "The full passage stays on this page." : "The preview stays short."}
        {reader ? "The dialog has its own state." : "Reading stays on the page."}
      </p>
    </section>
  </div>
  <section class="lesson-step">
    <div>
      <div class="eyebrow">02 / Build it</div>
      <h2>Keep your place.</h2>
      <p>
        Use <code>bind:open</code> when the surrounding page needs to know whether the passage is expanded.
        Omit the binding if Excerpt can manage that choice itself.
      </p>
      <p>
        Use Excerpt for read-only text. Keep essential instructions visible. The reader renders a
        second copy of the content, so avoid forms and duplicate IDs inside it.
      </p>
      <p class="note">
        This snippet works with 0.16.0. For the Expression and animation settings, copy the
        development example in the playground.
      </p>
    </div>
    <div class="source">
      <div>
        <span>Example.svelte</span><button onclick={copy} aria-live="polite">
          {copied === code ? "Copied" : copied === "failed" ? "Copy manually" : "Copy code"}
        </button>
      </div>
      <pre><code>{code}</code></pre>
    </div>
  </section>
  <section class="reference">
    <div class="eyebrow">03 / Reference</div>
    <h2>Choose the reading experience.</h2>
    <dl>
      {#each fields as field}<div>
          <dt><code>{field[0]}</code></dt>
          <dd><strong>{field[1]}</strong> {field[2]}</dd>
        </div>{/each}
    </dl>
    <a class="guide-link" href="#explore">Explore a complete example →</a>
  </section>
</main>
