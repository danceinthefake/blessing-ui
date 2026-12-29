<script lang="ts">
  import { onMount, tick } from "svelte";
  import { BlessIcon, blessExpressions, blessPalettes, useTheme } from "blessing-ui";
  import MotionToggle from "./MotionToggle.svelte";
  import { chooseExpression, preferences } from "./preferences.svelte";

  let { lang = "en" }: { lang?: string } = $props();
  const id = $derived(lang === "id");
  const title = $derived(id ? "Tampilan" : "Appearance");
  const moods = $derived([
    ["light", "sun", id ? "Siang" : "Daylight"],
    ["system", "system", id ? "Sistem" : "System"],
    ["golden", "sunset", id ? "Senja" : "Golden hour"],
    ["dark", "moon", id ? "Malam" : "Night"],
  ] as const);
  const theme = useTheme();
  const current = $derived(
    blessPalettes.find((item) => item.name === theme.palette) ?? blessPalettes[0],
  );
  const capitalize = (name: string) => name[0].toUpperCase() + name.slice(1);
  let open = $state(false);
  let container: HTMLDivElement;
  let trigger: HTMLButtonElement;

  // The shell uses the legacy dark class alongside the library's theme tokens.
  $effect(() => {
    document.documentElement.classList.toggle("dark", theme.isDark);
    const appearance = theme.theme === "system" ? "auto" : theme.isDark ? "dark" : "light";
    try {
      localStorage.setItem("vitepress-theme-appearance", appearance);
    } catch {}
  });

  onMount(() => {
    document.dispatchEvent(new Event("bless:appearance-ready"));
    const input = trigger.dataset.pending;
    delete trigger.dataset.pending;
    if (input) toggle(input === "keyboard");
  });

  async function toggle(keyboard: boolean) {
    open = !open;
    if (!open || !keyboard) return;
    await tick();
    container.querySelector<HTMLButtonElement>('.palettes [aria-pressed="true"]')?.focus();
  }

  function dismiss() {
    open = false;
    trigger.focus();
  }

  function outside(event: Event) {
    if (open && !event.composedPath().includes(container)) open = false;
  }

  function navigate(event: KeyboardEvent) {
    if (!open) return;
    if (event.key === "Escape") return dismiss();
    const button = event.target;
    if (!(button instanceof HTMLButtonElement)) return;
    const group = button.closest(".choices");
    if (!group) return;
    const items = Array.from(group.querySelectorAll("button"));
    const index = items.indexOf(button);
    const columns = group.classList.contains("palettes") ? 3 : 2;
    const next = {
      Home: 0,
      End: items.length - 1,
      ArrowRight: index + 1,
      ArrowLeft: index - 1,
      ArrowUp: index - columns,
      ArrowDown: index + columns,
    }[event.key];
    if (next === undefined) return;
    event.preventDefault();
    items[(next + items.length) % items.length].focus();
  }
</script>

<svelte:document onpointerdown={outside} onfocusin={outside} onkeydown={navigate} />

<div class="docs-appearance" bind:this={container}>
  <button
    bind:this={trigger}
    type="button"
    class="appearance-trigger"
    aria-label={title + ", " + capitalize(current.name)}
    aria-expanded={open}
    aria-controls="appearance-panel"
    onclick={(event) => toggle(event.detail === 0)}
  >
    <i style:background={current.color}></i>
    <span>{title}</span>
    <BlessIcon name={open ? "chevron-up" : "chevron-down"} size="14px" />
  </button>
  <div
    id="appearance-panel"
    role="group"
    aria-label={title}
    data-loading={id ? "Memuat tampilan…" : "Loading appearance…"}
    hidden={!open}
  >
    {#if open}
      <div class="caption">
        <strong>{title}</strong>
        <button type="button" aria-label={id ? "Tutup" : "Close"} onclick={dismiss}>
          <BlessIcon name="close" size="18px" />
        </button>
      </div>
      <p id="palette-label">{id ? "Palet" : "Palette"}</p>
      <div class="choices palettes" role="group" aria-labelledby="palette-label">
        {#each blessPalettes as { name, color } (name)}
          <button
            type="button"
            aria-pressed={theme.palette === name}
            onclick={() => theme.setPalette(name)}
          >
            <i style:background={color}></i>
            {capitalize(name)}
          </button>
        {/each}
      </div>
      <p id="mood-label">{id ? "Suasana" : "Mood"}</p>
      <div class="choices moods" role="group" aria-labelledby="mood-label">
        {#each moods as [mood, icon, label] (mood)}
          <button type="button" aria-pressed={theme.theme === mood} onclick={() => theme.set(mood)}>
            <BlessIcon name={icon} size="18px" />
            {label}
          </button>
        {/each}
      </div>
      <p id="expression-label">{id ? "Ekspresi" : "Expression"}</p>
      <div class="choices expressions" role="group" aria-labelledby="expression-label">
        {#each blessExpressions as name (name)}
          <button
            type="button"
            aria-pressed={preferences.expression === name}
            onclick={() => chooseExpression(name)}
          >
            {capitalize(name)}
          </button>
        {/each}
      </div>
      <MotionToggle {lang} />
    {:else}
      <span role="status"></span>
    {/if}
  </div>
</div>

<style>
  @import "./appearance.css";
  @import "./guide.css";
</style>
