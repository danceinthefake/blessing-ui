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
  const examples = [
    {
      label: "Chapter",
      title: "The last train",
      subtitle: "Chapter 4 · Maya’s draft",
      prompt:
        "Maya sent a chapter for review. You have one stop left. Can you find out why the train waited?",
      paragraphs: [
        "The doors had closed when the conductor leaned out and raised a hand. Across the tracks, a girl in a blue coat was running down the stairs.",
        "I looked at the clock. The last train never waited. The girl reached the platform and stopped, breathless, on the wrong side of the tracks.",
        "Then she lifted a little red flag. The conductor waved his own. Behind me an old man laughed.",
        "“Her father retires tonight,” he said. “He promised she could send him off.”",
      ],
    },
    {
      label: "Shift handover",
      title: "Friday handover",
      subtitle: "Packing desk · Evening team",
      prompt:
        "The morning team has a long handover note. Find out who will call the courier before you release the shipment.",
      paragraphs: [
        "The labels for order 204 arrived after the last collection. All six boxes are sealed and waiting on shelf B. Leave them there until the collection is confirmed.",
        "The evening team checked the delivery address against the invoice. The address is correct. The old labels in the top drawer have been marked void.",
        "Rina will call the courier at 08:30. She will post the collection number in the dispatch log.",
        "Once the number appears, scan the six new labels and move the boxes to the loading bay.",
      ],
    },
  ];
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
  let topic = $state(0);
  let expanded = $state([false, false]);
  let expression = $state<BlessExpression>("continuity");
  let title: HTMLHeadingElement;
  let copied = $state("");
  const example = $derived(examples[topic]);
  const code = $derived(
    `<script lang="ts">
  import { BlessExcerpt } from "blessing-ui";

  let open = $state(false);
</` +
      `script>

<BlessExcerpt
  title="${example.title}"
  subtitle="${example.subtitle}"
  maxHeight="9rem"
  bind:open
>
${example.paragraphs.map((p) => "  <p>" + p + "</p>").join("\n")}
</BlessExcerpt>`,
  );
  provideExpression(() => ({ expression }));
  onMount(() => {
    document.title = "Excerpt · Blessing UI";
    title.focus({ preventScroll: true });
    return () => {
      document.title = "Blessing UI · Homepage studies";
    };
  });
  async function copy() {
    try {
      await navigator.clipboard.writeText(code);
      copied = "Copied";
    } catch {
      copied = "Select the code below to copy it.";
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
        Try <strong>Expand full</strong>, then <strong>Open reader</strong>. Press Escape to return.
      </p>
      <label>
        Expression<select bind:value={expression}>
          {#each blessExpressions as option}<option value={option}>{option}</option>{/each}
        </select>
      </label>
    </section>
    <section class="paper" aria-label="Live example">
      <BlessExcerpt
        title={example.title}
        subtitle={example.subtitle}
        maxHeight="9rem"
        bind:open={expanded[topic]}
      >
        <div class="passage">
          {#each example.paragraphs as paragraph}<p>{paragraph}</p>{/each}
        </div>
      </BlessExcerpt>
      <p role="status">
        <code>open = {expanded[topic]}</code>
        {expanded[topic] ? "The full passage stays on this page." : "The preview stays short."} The dialog
        has its own state.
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
        The example uses the default reader. Expression controls are part of the design preview and
        are omitted from the snippet.
      </p>
    </div>
    <div class="source">
      <div>
        <span>Example.svelte</span><button onclick={copy} aria-live="polite">
          {copied || "Copy code"}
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
