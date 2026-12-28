<script lang="ts">
  import { provideExpression, type BlessExpressionOptions } from "blessing-ui";
  import {
    BlessAvatar,
    BlessBubble,
    BlessButton,
    BlessMessage,
    BlessMessageScroller,
    BlessText,
    BlessTextarea,
  } from "blessing-ui";
  import { mockChatApi } from "./api";
  import { useChat } from "./useChat.svelte";

  let { expression, expressionMotion }: BlessExpressionOptions = $props();
  provideExpression(() => ({ expression, expressionMotion }));

  const chat = useChat(mockChatApi);
  // Enter sends — but not the Enter that confirms an IME conversion (Japanese, Chinese, Korean input)
  function onEnter(e: KeyboardEvent) {
    if (e.isComposing || e.keyCode === 229) return;
    e.preventDefault();
    submit();
  }
  // sending empties the draft, which disables a focused Send: keep writing in the box instead
  let composer = $state<HTMLFormElement>();
  function submit() {
    chat.send();
    composer?.querySelector("textarea")?.focus();
  }
</script>

<div class="chat">
  <header class="chat__head">
    <BlessAvatar name="加藤 恵" size="sm" />
    <div>
      <BlessText weight="bold" size="sm">加藤 恵</BlessText>
      <BlessText as="p" size="2xs" muted>{chat.typing ? "typing…" : "online"}</BlessText>
    </div>
  </header>
  <BlessMessageScroller class="chat__thread" height="100%">
    {#each chat.messages as m (m.id)}
      <BlessMessage
        name={m.from === "them" ? "加藤 恵" : "You"}
        time={m.time}
        align={m.from === "me" ? "end" : "start"}
        compact
      >
        <BlessBubble
          variant={m.from === "me" ? "outline" : "surface"}
          align={m.from === "me" ? "end" : "start"}
        >
          {m.text}
        </BlessBubble>{#snippet avatarSlot()}
          {#if m.from === "them"}
            <BlessAvatar name="加藤 恵" size="xs" />{/if}
        {/snippet}
      </BlessMessage>
    {/each}
    {#if chat.typing}
      <BlessMessage name="加藤 恵" compact>
        <BlessBubble variant="surface">
          <span class="chat__dots" aria-hidden="true">···</span>
          <span class="chat__sr">typing</span>
        </BlessBubble>{#snippet avatarSlot()}
          <BlessAvatar name="加藤 恵" size="xs" />{/snippet}
      </BlessMessage>
    {/if}
  </BlessMessageScroller>
  <form
    bind:this={composer}
    class="chat__composer"
    onsubmit={(e) => {
      e.preventDefault();
      submit();
    }}
  >
    <BlessTextarea
      bind:value={chat.draft}
      rows={1}
      autogrow
      placeholder="Message"
      aria-label="Message"
      onkeydown={(e: KeyboardEvent) => {
        if (e.key === "Enter" && !e.shiftKey && !e.ctrlKey && !e.altKey && !e.metaKey) onEnter(e);
      }}
    />
    <BlessButton type="submit" disabled={!chat.draft.trim()}>Send</BlessButton>
  </form>
</div>

<style>
  .chat__sr {
    position: absolute;
    width: 1px;
    height: 1px;
    overflow: hidden;
    clip-path: inset(50%);
  }
  .chat {
    display: grid;
    grid-template-rows: auto 1fr auto;
    height: 100%;
    min-height: 400px;
  }
  .chat__head {
    display: flex;
    align-items: center;
    gap: var(--bless-space-3);
    padding: var(--bless-space-3) var(--bless-space-4);
    border-bottom: var(--bless-border-width) solid var(--bless-color-border);
  }
  :global(.chat__thread) {
    min-height: 0;
    padding: var(--bless-space-4);
  }
  .chat__dots {
    letter-spacing: 0.2em;
    animation: chat-blink 1s steps(2) infinite;
  }
  @media (prefers-reduced-motion: reduce) {
    .chat__dots {
      animation: none;
    }
  }
  @keyframes chat-blink {
    50% {
      opacity: 0.3;
    }
  }
  .chat__composer {
    display: flex;
    gap: var(--bless-space-2);
    align-items: flex-end;
    padding: var(--bless-space-3) var(--bless-space-4);
    border-top: var(--bless-border-width) solid var(--bless-color-border);
  }
  .chat__composer > :global(:first-child) {
    flex: 1;
  }
</style>
