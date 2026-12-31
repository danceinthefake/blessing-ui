<script lang="ts">
  import { onMount } from "svelte";
  import { useExpression, useTheme } from "blessing-ui";
  import { createPressGuard } from "../../../../../packages/svelte/src/runes/press";
  import type { Example } from "../excerpt";
  import type { Starter } from "./starter";

  let {
    id,
    title,
    opening,
    code,
    example,
    editSettings,
  }: {
    id: boolean;
    title: string;
    opening: string;
    code: string;
    example: Example;
    editSettings: () => void;
  } = $props();

  const presses = createPressGuard();
  const theme = useTheme();
  const section = useExpression();
  const passage = useExpression(() => example);
  let calm = $state(false);
  let pending = $state.raw<AbortController>();
  let trigger: HTMLButtonElement;
  let cancelButton = $state<HTMLButtonElement>();
  let message = $state("");
  const project: Starter = $derived({
    id,
    code,
    calm,
    presentation: section(),
    palette: theme.palette,
    mood: theme.isDark ? "dark" : theme.theme === "golden" ? "golden" : "light",
  });
  const moodNames = $derived(
    id
      ? { light: "Siang", golden: "Senja", dark: "Malam" }
      : { light: "Daylight", golden: "Golden hour", dark: "Night" },
  );
  const settings = $derived([
    [id ? "Palet" : "Palette", capitalize(project.palette)],
    [id ? "Suasana" : "Mood", moodNames[project.mood]],
    ["Expression", capitalize(passage().expression), example.expression],
    [
      id ? "Animasi Expression" : "Expression motion",
      toggle(passage().expressionMotion),
      example.expressionMotion,
    ],
    [id ? "Tinggi ringkasan" : "Preview height", example.height],
    [
      id ? "Tampilan awal" : "Starts",
      example.open ? (id ? "Lengkap" : "Expanded") : id ? "Ringkasan" : "Collapsed",
    ],
    [id ? "Mode baca" : "Focused reader", toggle(example.reader)],
  ] as const);

  onMount(() => {
    const root = document.documentElement;
    const update = () => {
      calm = root.dataset.motion === "calm";
    };
    update();
    const observer = new MutationObserver(update);
    observer.observe(root, { attributes: true, attributeFilter: ["data-motion"] });
    return () => observer.disconnect();
  });

  // Expire an attempt on every revision, including an edit followed by undo.
  $effect(() => {
    void project;
    return invalidate;
  });

  async function download(event: MouseEvent) {
    if (pending || presses.blocked(event)) return;
    const snapshot = project;
    const attempt = new AbortController();
    pending = attempt;
    message = id ? "Menyiapkan proyek…" : "Preparing the project…";
    const timeout = setTimeout(() => {
      if (pending === attempt) fail();
    }, 30000);
    try {
      const { prepareStarter } = await import("./starter");
      if (pending !== attempt) return;
      const blob = await prepareStarter(snapshot, attempt.signal);
      if (pending !== attempt) return;

      const link = document.createElement("a");
      link.href = URL.createObjectURL(blob);
      link.download = "reading-list.zip";
      setTimeout(() => URL.revokeObjectURL(link.href), 30000);
      link.click();
      finish();
      message = id
        ? "Periksa unduhan untuk menemukan reading-list.zip."
        : "Check your downloads for reading-list.zip.";
    } catch {
      if (pending === attempt) fail();
    } finally {
      clearTimeout(timeout);
    }
  }

  function fail() {
    pending?.abort();
    finish();
    message = id
      ? "Proyek belum siap. Periksa koneksi lalu coba lagi."
      : "Couldn’t prepare the project. Check your connection and try again.";
  }

  function invalidate() {
    message = "";
    if (!pending) return;
    pending.abort();
    finish();
    message = id
      ? "Unduhan belum dimulai. Periksa pengaturan lalu unduh lagi."
      : "No download started. Review your settings and download again.";
  }

  function cancel() {
    if (!pending) return;
    pending.abort();
    pending = undefined;
    message = id
      ? "Unduhan dibatalkan. Pengaturan Anda tetap sama."
      : "Download canceled. Your settings are unchanged.";
    trigger.focus();
  }

  function finish() {
    pending = undefined;
    if (cancelButton && document.activeElement === cancelButton) trigger.focus();
  }

  function toggle(value: boolean) {
    return value ? (id ? "Aktif" : "On") : id ? "Nonaktif" : "Off";
  }

  function capitalize(name: string) {
    return name[0].toUpperCase() + name.slice(1);
  }
</script>

<svelte:window onpagehide={invalidate} />

<div class="review">
  <strong>{title}</strong>
  <p>{opening}</p>
  <dl>
    {#each settings as [label, value, override] (label)}
      <div>
        <dt>{label}</dt>
        <dd>
          {value}
          {#if override !== undefined}
            <small>({id ? "khusus teks ini" : "this passage"})</small>
          {/if}
        </dd>
      </div>
    {/each}
  </dl>
  {#if calm}
    <p>{id ? "Aplikasi juga membatasi animasi." : "The app also uses calm motion."}</p>
  {/if}
  <div class="choices">
    <button
      type="button"
      class="download"
      bind:this={trigger}
      aria-disabled={!!pending}
      aria-busy={!!pending}
      onpointerdown={(event) => presses.begin(event, !!pending)}
      onclick={download}
      onkeydown={(event) => {
        if ((event.key === "Enter" || event.key === " ") && (event.repeat || pending))
          event.preventDefault();
      }}
    >
      {id ? "Unduh proyek ZIP" : "Download starter ZIP"}
    </button>
    {#if pending}
      <button type="button" bind:this={cancelButton} onclick={cancel}>
        {id ? "Batalkan" : "Cancel"}
      </button>
    {/if}
    <button type="button" onclick={editSettings}>{id ? "Ubah pengaturan" : "Edit settings"}</button>
  </div>
  <div role="status">{message}</div>
  <p>
    {#if id}
      Ekstrak <code>reading-list.zip</code>. Di folder <code>reading-list</code>, gunakan Node.js 26
      untuk menjalankan <code>pnpm install</code> lalu <code>pnpm dev</code>. Baca sampai akhir,
      lalu pilih <strong>Tandai sudah dibaca</strong>. Anda bisa membatalkannya. Tanda hilang saat
      halaman dimuat ulang.
    {:else}
      Extract <code>reading-list.zip</code>. In <code>reading-list</code>, use Node.js 26 to run
      <code>pnpm install</code>
      then <code>pnpm dev</code>. Read to the end and choose <strong>Mark as read</strong>. You can
      undo it. Reloading clears the mark.
    {/if}
  </p>
</div>

<style>
  .review {
    padding-top: 0.5rem;
    font-size: 0.875rem;
    overflow-wrap: anywhere;
  }
  .review p {
    margin: 0.5rem 0;
    line-height: 1.6;
  }
  dl {
    display: grid;
    gap: 0.75rem;
    margin: 1rem 0;
  }
  @container (min-width: 25rem) {
    dl {
      grid-template-columns: repeat(2, minmax(0, 1fr));
    }
  }
  dd {
    margin: 0;
    font-weight: bold;
  }
  small {
    margin-inline-start: 0.25rem;
    font-size: 0.8125rem;
    font-weight: normal;
  }
  code {
    white-space: nowrap;
  }
  .choices {
    display: flex;
    flex-wrap: wrap;
    gap: 0.5rem;
  }
  button {
    min-height: 48px;
    padding: 0.5rem 1rem;
    color: var(--ink);
    font-weight: bold;
  }
  .download {
    border: 1px solid currentColor;
    border-radius: 8px;
  }
  button:focus-visible {
    outline: 2px solid var(--ink);
    outline-offset: 2px;
  }
  button:hover {
    text-decoration: underline;
  }
  [role="status"]:not(:empty) {
    margin-top: 0.75rem;
    font-weight: bold;
  }
</style>
