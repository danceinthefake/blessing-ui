<script module lang="ts">
  import type { BlessExpressionOptions } from "../runes/useExpression.svelte";
  export interface BlessConversation {
    id: string;
    name: string;
    avatar?: string;
    last: string;
    time: string;
    unread?: number;
    online?: boolean;
    typing?: boolean;
  }

  export interface BlessConversationListLabels {
    title: string;
    typing: string;
    online: string;
    unread: (count: number) => string;
  }

  export interface BlessConversationListProps extends BlessExpressionOptions {
    conversations: BlessConversation[];
    selected?: string;
    labels?: Partial<BlessConversationListLabels>;
    class?: string;
    [key: string]: unknown;
  }
</script>

<script lang="ts">
  import { useExpressionFrame } from "../runes/useExpression.svelte";
  import "@blessing-ui/core/styles/component-expressions.css";
  import { useLabelPack } from "../runes/useLabels.svelte";
  import BlessAvatar from "./BlessAvatar.svelte";
  import "@blessing-ui/core/styles/components/BlessConversationList.css";
  import "@blessing-ui/core/styles/sr.css";

  let {
    expression,
    expressionMotion,
    conversations,
    selected = $bindable<string | undefined>(),
    labels,
    class: className = "",
    ...rest
  }: BlessConversationListProps = $props();

  const expressionFrame = useExpressionFrame("panel", () => ({ expression, expressionMotion }));

  const pack = useLabelPack("BlessConversationList");
  const text = $derived<BlessConversationListLabels>({
    title: "Conversations",
    typing: "typing…",
    online: "online",
    unread: (n: number) => (n === 1 ? "1 unread message" : `${n} unread messages`),
    ...(pack() as Partial<BlessConversationListLabels>),
    ...labels,
  });
</script>

<nav
  class={["bless-convos", className].filter(Boolean).join(" ")}
  aria-label={text.title}
  {...rest}
  {...expressionFrame()}
>
  <ul class="bless-stagger bless-convos__list">
    {#each conversations as c (c.id)}
      <li>
        <button
          type="button"
          class={["bless-convos__item", (c.unread ?? 0) > 0 ? "is-unread" : ""]
            .filter(Boolean)
            .join(" ")}
          aria-current={selected === c.id ? "true" : undefined}
          onclick={() => (selected = c.id)}
        >
          <span class="bless-convos__avatar">
            <BlessAvatar name={c.name} src={c.avatar} alt="" size="md" />
            {#if c.online}
              <span class="bless-convos__dot" aria-hidden="true"></span>
            {/if}
          </span>
          <span class="bless-convos__main">
            <span class="bless-convos__top">
              <span class="bless-convos__name">{c.name}</span>
              {#if c.online}
                <span class="bless-sr">, {text.online}</span>
              {/if}
              <span class="bless-convos__time">{c.time}</span>
            </span>
            <span class="bless-convos__bottom">
              <span
                class={["bless-convos__last", c.typing ? "is-typing" : ""]
                  .filter(Boolean)
                  .join(" ")}
              >
                {c.typing ? text.typing : c.last}
              </span>
              {#if (c.unread ?? 0) > 0}
                <span class="bless-convos__badge">
                  <span aria-hidden="true">{c.unread! > 99 ? "99+" : c.unread}</span>
                  <span class="bless-sr">{text.unread(c.unread!)}</span>
                </span>
              {/if}
            </span>
          </span>
        </button>
      </li>
    {/each}
  </ul>
</nav>
