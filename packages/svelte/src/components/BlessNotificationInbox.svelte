<script module lang="ts">
  import type { BlessExpressionOptions } from "../runes/useExpression.svelte";
  import type { Placement } from "../runes/useFloating.svelte";

  export interface BlessNotice {
    id: string;
    title: string;
    body?: string;
    time?: string;
    read?: boolean;
    href?: string;
  }

  export interface BlessNotificationInboxLabels {
    title: string;
    bell: (unread: number) => string;
    readAll: string;
    dismiss: string;
    empty: string;
    unread: string;
  }

  export interface BlessNotificationInboxProps extends BlessExpressionOptions {
    items: BlessNotice[];
    open?: boolean;
    placement?: Placement;
    max?: number;
    labels?: Partial<BlessNotificationInboxLabels>;
    class?: string;
    onread?: (id: string) => void;
    onreadAll?: () => void;
    ondismiss?: (id: string) => void;
    onselect?: (notice: BlessNotice) => void;
    [key: string]: unknown;
  }
</script>

<script lang="ts">
  import { useLabelPack } from "../runes/useLabels.svelte";
  import { useLink } from "../runes/useLink.svelte";
  import BlessButton from "./BlessButton.svelte";
  import BlessIndicator from "./BlessIndicator.svelte";
  import BlessPopover from "./BlessPopover.svelte";
  import "@blessing-ui/core/styles/sr.css";
  import "@blessing-ui/core/styles/components/BlessNotificationInbox.css";

  let {
    expression,
    expressionMotion,
    items,
    open = $bindable(false),
    placement = "bottom-end",
    max = 99,
    labels,
    class: className = "",
    onread,
    onreadAll,
    ondismiss,
    onselect,
    ...rest
  }: BlessNotificationInboxProps = $props();

  const pack = useLabelPack("BlessNotificationInbox");
  const text = $derived<BlessNotificationInboxLabels>({
    title: "Notifications",
    bell: (n: number) => (n ? `Notifications, ${n} unread` : "Notifications"),
    readAll: "Mark all as read",
    dismiss: "Dismiss",
    empty: "You are all caught up.",
    unread: "Unread",
    ...(pack() as Partial<BlessNotificationInboxLabels>),
    ...labels,
  });

  const link = useLink();
  const unread = $derived(items.filter((i) => !i.read).length);

  function pick(n: BlessNotice) {
    if (!n.read) onread?.(n.id);
    onselect?.(n);
  }
</script>

<BlessPopover
  bind:open
  title={text.title}
  {placement}
  class={className}
  {...rest}
  {expression}
  {expressionMotion}
>
  {#snippet trigger()}
    <BlessButton variant="ghost" icon aria-label={text.bell(unread)}>
      <BlessIndicator value={unread} {max} color="danger">
        <svg
          viewBox="0 0 24 24"
          width="20"
          height="20"
          fill="none"
          stroke="currentColor"
          stroke-width="1.5"
          aria-hidden="true"
        >
          <path d="M6 17V11a6 6 0 0 1 12 0v6l1.5 2h-15zM10 21h4" />
        </svg>
      </BlessIndicator>
    </BlessButton>
  {/snippet}
  <div class="bless-inbox__panel">
    <div class="bless-inbox__head">
      <BlessButton variant="ghost" size="sm" disabled={!unread} onclick={() => onreadAll?.()}>
        {text.readAll}
      </BlessButton>
    </div>
    {#if !items.length}
      <p class="bless-inbox__empty">{text.empty}</p>
    {:else}
      <ul class="bless-stagger bless-inbox__list">
        {#each items as n (n.id)}
          {@const t = link(n.href, undefined, "button")}
          <li
            class={["bless-inbox__item", !n.read ? "bless-inbox__item--unread" : ""]
              .filter(Boolean)
              .join(" ")}
          >
            {#if !n.read}<span class="bless-inbox__dot" aria-hidden="true"></span>{/if}
            <div class="bless-inbox__main">
              {#if typeof t.is === "string"}
                <svelte:element
                  this={t.is}
                  {...t.attrs}
                  class="bless-inbox__open"
                  onclick={() => pick(n)}
                >
                  {#if !n.read}<span class="bless-inbox__sr bless-sr">{text.unread}: </span>{/if}
                  {n.title}
                </svelte:element>
              {:else}
                {@const Tag = t.is}
                <Tag {...t.attrs} class="bless-inbox__open" onclick={() => pick(n)}>
                  {#if !n.read}<span class="bless-inbox__sr bless-sr">{text.unread}: </span>{/if}
                  {n.title}
                </Tag>
              {/if}
              {#if n.body}<span class="bless-inbox__body">{n.body}</span>{/if}
              {#if n.time}<span class="bless-inbox__time">{n.time}</span>{/if}
            </div>
            <button
              type="button"
              class="bless-inbox__dismiss"
              aria-label={`${text.dismiss}: ${n.title}`}
              onclick={() => ondismiss?.(n.id)}
            >
              <span aria-hidden="true">×</span>
            </button>
          </li>
        {/each}
      </ul>
    {/if}
  </div>
</BlessPopover>
