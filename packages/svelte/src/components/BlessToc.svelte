<script module lang="ts">
  export interface BlessTocItem {
    id: string;
    label: string;
    level?: number;
  }

  export interface BlessTocProps {
    items?: BlessTocItem[];
    selector?: string;
    label?: string;
    rootMargin?: string;
    class?: string;
    [key: string]: unknown;
  }
</script>

<script lang="ts">
  import { untrack } from "svelte";
  import { useScrollSpy } from "../runes/useScrollSpy.svelte";
  import "@blessing-ui/core/styles/components/BlessToc.css";

  let {
    items,
    selector = "h2, h3",
    label = "On this page",
    rootMargin,
    class: className = "",
    ...rest
  }: BlessTocProps = $props();

  let found = $state<BlessTocItem[]>([]);
  const list = $derived(items ?? found);

  const spy = useScrollSpy(
    () => (items ? items.map((i) => i.id) : selector),
    // the observer reads rootMargin once, when it starts
    untrack(() => (rootMargin ? { rootMargin } : {})),
  );

  $effect(() => {
    if (items || typeof document === "undefined") return;
    found = Array.from(document.querySelectorAll<HTMLElement>(selector))
      .filter((h) => h.id)
      .map((h) => ({
        id: h.id,
        label: h.textContent?.trim() ?? h.id,
        level: Math.max(0, Number(h.tagName.slice(1)) - 2) || 0,
      }));
  });
</script>

<nav class={["bless-toc", className].filter(Boolean).join(" ")} aria-label={label} {...rest}>
  {#if list.length}
    <ol class="bless-toc__list">
      {#each list as i (i.id)}
        <li style:--_level={i.level ?? 0}>
          <a
            class="bless-toc__link"
            href={`#${i.id}`}
            aria-current={spy.active === i.id ? "location" : undefined}>{i.label}</a
          >
        </li>
      {/each}
    </ol>
  {/if}
</nav>