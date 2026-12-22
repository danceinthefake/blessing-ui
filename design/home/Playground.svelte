<script lang="ts">
  import { onMount } from "svelte";
  import BlessExcerpt from "../../packages/svelte/src/components/BlessExcerpt.svelte";
  import {
    blessExpressions,
    provideExpression,
    type BlessExpression,
  } from "../../packages/svelte/src/runes/useExpression.svelte";
  import { blessPalettes } from "../../packages/svelte/src/runes/useTheme.svelte";
  import { examples } from "./passages";
  import Coast from "./Coast.svelte";
  import "./playground.css";

  let {
    topic = $bindable(),
    expanded = $bindable(),
    expression = $bindable(),
    palette = $bindable(),
    motion = $bindable(),
    height = $bindable(),
    reader = $bindable(),
  }: {
    topic: number;
    expanded: boolean[];
    expression: BlessExpression;
    palette: string;
    motion: boolean;
    height: string;
    reader: boolean;
  } = $props();
  const cues = {
    continuity: "A point follows the passage along its lower edge.",
    composition: "The edges close around the passage.",
    dialogue: "The two sides answer each other in turn.",
    narration: "A line traces the bottom of the passage.",
  };
  const icons = [
    "M2 16Q6 16 10 10T22 4 M14 17a3 3 0 1 0 6 0a3 3 0 1 0-6 0",
    "M2 3H22V21H2Z M13 3L9 21 M11 12H22",
    "M3 4H21V16H12L7 21V16H3Z M7 9H17 M7 12H14",
    "M3 5H21 M3 10H17 M3 15H21 M3 20H10",
  ];
  let controls: HTMLElement;
  let output: HTMLElement;
  let reduced = $state(false);

  let copied = $state("");
  let title: HTMLHeadingElement;
  const example = $derived(examples[topic]);
  const code = $derived(
    `<script lang="ts">
  import { BlessExcerpt, provideExpression } from "blessing-ui";

  provideExpression({
    expression: "${expression}",
    expressionMotion: ${motion}
  });
  let open = $state(${expanded[topic]});
</` +
      `script>

<!-- Set data-palette="${palette.toLowerCase()}" on the document root. -->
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
    document.title = "Excerpt playground · Blessing UI";
    title.focus({ preventScroll: true });
    const media = matchMedia("(prefers-reduced-motion: reduce)");
    const sync = () => (reduced = media.matches);
    sync();
    media.addEventListener("change", sync);
    return () => {
      media.removeEventListener("change", sync);
      document.title = "Blessing UI · Homepage studies";
    };
  });
  function reset() {
    expression = "continuity";
    palette = "Megumi";
    motion = true;
    height = "9rem";
    reader = true;
  }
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

<main class="playground">
  <div class="play-head">
    <div>
      <a href="#excerpt" class="guide-link">← Excerpt guide</a>
      <h1 tabindex="-1" bind:this={title}>Playground<em>.</em></h1>
      <p>Expand a passage. Change its Expression. Keep your place.</p>
    </div>
    <div class="scene"><Coast /></div>
  </div>
  <div class="bench">
    <section class="controls" tabindex="-1" bind:this={controls} aria-label="Customize Excerpt">
      <button class="jump" onclick={() => output.focus()}>Jump to preview ↓</button>
      <div class="control-head">
        <h2>Appearance</h2>
        <button onclick={reset}>Reset settings</button>
      </div>
      <fieldset>
        <legend>Expression</legend>
        <div class="modes">
          {#each blessExpressions as name, i}
            <button aria-pressed={name === expression} onclick={() => (expression = name)}>
              <svg
                aria-hidden="true"
                viewBox="0 0 24 24"
                width="24"
                height="24"
                stroke="currentColor"
                stroke-width="1.6"
                fill="none"
                stroke-linejoin="round"
                stroke-linecap="round"
              >
                <path d={icons[i]} />
              </svg>
              {name}
            </button>
          {/each}
        </div>
      </fieldset>
      <fieldset>
        <legend>Palette · {palette}</legend>
        <div class="swatches">
          {#each blessPalettes as swatch}
            {@const name = swatch.name[0].toUpperCase() + swatch.name.slice(1)}
            <button
              title={name}
              aria-label={name}
              aria-pressed={name === palette}
              onclick={() => (palette = name)}
              style:--swatch={swatch.color}
            ></button>
          {/each}
        </div>
      </fieldset>
      <label>
        Expression animation<input type="checkbox" role="switch" bind:checked={motion} />
      </label>
      <p class="hint" aria-live="polite">
        {reduced
          ? "Your system requests reduced motion. Animation stays off."
          : motion
            ? cues[expression]
            : "The visual treatment stays in place without its cue."}
      </p>
      <label>
        Preview height<select bind:value={height}>
          {#each ["7rem", "9rem", "11rem"] as value}<option>{value}</option>{/each}
        </select>
      </label>
      <label>
        Offer focused reader<input type="checkbox" role="switch" bind:checked={reader} />
      </label>
      <p class="hint">
        Height applies when collapsed. Reset keeps your passage and expansion state.
      </p>
    </section>
    <section class="output" tabindex="-1" bind:this={output} aria-label="Result">
      <div class="paper">
        <div class="choices" role="group" aria-label="Example">
          {#each examples as item, i}<button aria-pressed={i === topic} onclick={() => (topic = i)}>
              {item.label}
            </button>{/each}
        </div>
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
          {expanded[topic] ? "Expanded inline" : "Collapsed preview"} · {reader
            ? "Reader enabled"
            : "Inline only"}
        </p>
      </div>
      <button class="jump" onclick={() => controls.focus()}>↑ Back to settings</button>
      <div class="source">
        <div>
          <span>Excerpt.svelte</span><button onclick={copy} aria-live="polite">
            {copied === code ? "Copied" : copied === "failed" ? "Copy manually" : "Copy code"}
          </button>
        </div>
        <pre><code>{code}</code></pre>
      </div>
      <p class="hint">
        This snippet uses the development build of Blessing UI. The Expression provider sets the
        choice for this section. The palette applies to the whole document.
      </p>
    </section>
  </div>
</main>
