<script lang="ts">
  import { choice, updateView } from "./view";
  import { onMount, tick } from "svelte";
  import { shiftsFor, weekLabel, type Week } from "./weeks";
  import Coast from "./Coast.svelte";
  let { layout, week = 16 }: { layout?: "a" | "b"; week?: Week } = $props();
  const layouts = $derived(layout === "a" ? [0] : layout === "b" ? [1] : [0, 1]);
  let title = $state<HTMLHeadingElement>();
  let language = $state(choice("lang", ["en", "id"], "en"));
  const limits = [260, 360, 560];
  let width = $state(choice("limit", limits, 360));
  $effect(() => {
    if (!layout) updateView({ lang: language !== "en" && language, limit: width !== 360 && width });
  });
  let reviewed = $state([false, false, false]);
  const id = $derived(language === "id");
  const unit = $derived(id ? "jam" : "h");
  const shifts = $derived(shiftsFor(week, id));
  const reasons = $derived(shifts.filter((shift) => shift.reason).length);
  let compact = $state(false);

  // A moves the controls after the total. Return focus to the same shift when it moves.
  function fitReasons(panel: HTMLElement, automatic: boolean) {
    if (!automatic) return;
    const observer = new ResizeObserver(async ([entry]) => {
      if (!entry) return;
      const below = entry.contentRect.width < 300;
      if (below === compact) return;
      const shift = panel.querySelector<HTMLInputElement>("input:focus")?.dataset.shift;
      compact = below;
      if (shift !== undefined) {
        await tick();
        panel.querySelector<HTMLInputElement>(`input[data-shift="${shift}"]`)?.focus();
      }
    });
    // The date spans the content width. Moving the reasons changes only the panel height.
    observer.observe(panel.querySelector("strong")!);
    return { destroy: () => observer.disconnect() };
  }
  const total = (key: "before" | "after") => shifts.reduce((sum, row) => sum + row[key], 0);
  const count = $derived(reviewed.filter(Boolean).length);
  onMount(() => {
    if (layout) return;
    document.title = "Two corrections · Blessing UI";
    title?.focus({ preventScroll: true });
  });
</script>

<main class="playground" class:trial={!!layout}>
  {#if layout}
    <h1>{id ? "Periksa jam kerja Rina" : "Review Rina’s hours"}</h1>
    <p>
      {id
        ? "Anda berperan sebagai Bayu. Centang setiap alasan yang sudah Anda periksa. Apa yang akan Anda lakukan selanjutnya?"
        : "You’re Bayu. Check off each reason you’ve reviewed. What would you do next?"}
    </p>
  {:else}
    <div class="play-head">
      <div>
        <a class="guide-link" href="#surfaces">← Back to the layout comparison</a>
        <h1 bind:this={title} tabindex="-1">Still <em>22 hours.</em></h1>
        <p>
          Rina corrected two shifts. Bayu sees the same weekly total. Find the missing hour and the
          extra hour, then check each reason. Both views track the same review.
        </p>
      </div>
      <div class="scene"><Coast /></div>
    </div>
    <div class="review-tools">
      <label>
        Example language<select bind:value={language}>
          <option value="en">English</option><option value="id">Bahasa Indonesia</option>
        </select>
      </label>
      <label>
        Panel limit<select bind:value={width}>
          {#each limits as w}<option value={w}>{w} px</option>{/each}
        </select>
      </label>
      <p role="status" lang={language}>
        {id
          ? `${count} dari ${reasons} alasan diperiksa`
          : `${count} of ${reasons} reasons checked`}{#if count === reasons}
          <span>{id ? "Menunggu persetujuan" : "Approval pending"}</span>{/if}
      </p>
      <button onclick={() => (reviewed = [false, false, false])}>Reset checks</button>
    </div>
  {/if}
  <div class="panels" style:--limit={width + "px"}>
    {#each layouts as i}
      <section>
        {#if !layout}<h2>
            <span>{i ? "B" : "A"}</span>{i ? "Under each shift" : "Automatic layout"}
          </h2>{/if}
        <article lang={language} use:fitReasons={!i}>
          <strong>Rina, {weekLabel(week, id)}</strong>
          {#if !layout}<h3>{id ? "Dua koreksi" : "Two corrections"}</h3>{/if}
          {#snippet note(index: number)}
            {@const row = shifts[index]!}
            <label class="note">
              <input type="checkbox" data-shift={index} bind:checked={reviewed[index]} />
              <span>
                <b>
                  {row.day}
                  {row.after > row.before ? "+" : "−"}{Math.abs(row.after - row.before)}
                  {unit}
                </b>{row.reason}
              </span>
            </label>
          {/snippet}
          <table aria-label={id ? "Jam kerja Rina" : "Rina’s hours"}>
            <thead>
              <tr>
                <th scope="col">{id ? "Hari" : "Day"}</th><th scope="col">
                  {id ? "Sebelum" : "Before"}
                </th><th scope="col">{id ? "Sesudah" : "After"}</th>{#if !i && !compact}<th
                    scope="col"
                  >
                    {id ? "Alasan" : "Reason"}
                  </th>{/if}
              </tr>
            </thead>
            {#each shifts as row, index}
              <tbody>
                <tr>
                  <th scope="row">{row.day}</th>
                  <td>{row.before} {unit}</td>
                  <td class:changed={!!row.reason}>{row.after} {unit}</td>
                  {#if !i && !compact}<td>
                      {#if row.reason}{@render note(index)}{:else}—{/if}
                    </td>{/if}
                </tr>
                {#if i && row.reason}<tr><td colspan="3">{@render note(index)}</td></tr>{/if}
              </tbody>
            {/each}
            <tfoot>
              <tr>
                <th scope="row">Total</th><td>{total("before")} {unit}</td><td>
                  {total("after")}
                  {unit}
                </td>{#if !i && !compact}<td>0 {unit}</td>{/if}
              </tr>
            </tfoot>
          </table>
          {#if !i && compact}<div class="below">
              {#each shifts as row, index}{#if row.reason}{@render note(index)}{/if}{/each}
            </div>{/if}
        </article>
      </section>
    {/each}
  </div>
  {#if layout}
    <p role="status">
      {#if count === reasons}{id
          ? "Semua alasan sudah diperiksa. Menunggu persetujuan."
          : "All reasons checked. Approval pending."}{/if}
    </p>
  {/if}
</main>

<style>
  .trial {
    width: min(90%, 560px);
    margin: 5vh auto;
  }
  .trial h1 {
    font-size: clamp(1.5rem, 5vw, 2rem);
    letter-spacing: -0.04em;
  }
  .trial p {
    margin: 12px 0 24px;
  }
  .trial .panels {
    justify-content: start;
  }
  strong {
    display: block;
  }
  .trial strong {
    margin-bottom: 12px;
  }
  .play-head p {
    max-width: 60ch;
  }
  .review-tools,
  .panels {
    display: flex;
    gap: 24px;
    flex-wrap: wrap;
  }
  .review-tools {
    align-items: end;
    border-block: 1px solid var(--line);
    padding: 16px 0;
    margin-bottom: 32px;
  }
  .review-tools label {
    display: grid;
    gap: 8px;
    font-weight: 600;
  }
  select {
    padding: 8px 12px;
    border: 1px solid var(--edge-color);
    border-radius: 8px;
    font-weight: 400;
    text-transform: none;
  }
  button,
  select,
  .note {
    min-height: 44px;
  }
  button,
  strong,
  .changed,
  b {
    font-weight: 650;
    color: var(--pink);
  }
  .review-tools p {
    margin-left: auto;
    min-height: 44px;
    line-height: 1.5;
    padding-block: 8px;
  }
  .review-tools p span {
    margin-inline-start: 8px;
  }
  h2 span {
    margin-right: 12px;
    color: var(--pink);
  }
  @media (max-width: 600px) {
    .review-tools {
      display: grid;
      grid-template-columns: minmax(0, 1fr) auto;
      gap: 12px;
    }
    .review-tools label {
      grid-column: 1 / -1;
      grid-template-columns: 1fr;
    }
    .review-tools p {
      margin-left: 0;
    }
    select {
      width: 100%;
    }
  }
  .panels {
    justify-content: center;
  }
  section {
    width: min(100%, var(--limit));
  }
  h2 {
    font-size: 1.25rem;
    letter-spacing: -0.04em;
    margin-bottom: 16px;
  }
  article {
    background: var(--panel);
    padding: 20px;
    border: 1px solid var(--line);
    border-radius: 16px;
    font-size: 0.875rem;
  }
  h3 {
    font: normal 2rem/1.25 var(--serif);
    margin: 8px 0 16px;
  }
  table {
    width: 100%;
    border-spacing: 0;
    font-variant-numeric: tabular-nums;
    text-align: left;
  }
  th,
  td {
    padding: 8px 4px;
    vertical-align: top;
  }
  tr > :first-child {
    padding-left: 0;
  }
  tr > :last-child {
    padding-right: 0;
  }
  tr > :nth-child(-n + 3):not([colspan]) {
    white-space: nowrap;
    width: 1%;
  }
  tr > :is(:nth-child(2), :nth-child(3)) {
    text-align: right;
  }
  tr:last-child > * {
    border-bottom: 1px solid var(--line);
  }
  tfoot {
    font-weight: 650;
  }
  td[colspan] {
    padding-top: 0;
  }
  .note {
    display: grid;
    grid-template-columns: 20px 1fr;
    gap: 8px;
    align-items: start;
    cursor: pointer;
    font-weight: 400;
    line-height: 1.5;
  }
  .below {
    display: grid;
    gap: 16px;
    margin-top: 16px;
  }
  b {
    display: block;
  }
  input {
    width: 20px;
    height: 20px;
    margin: 0;
    accent-color: var(--pink);
  }
</style>
