<script lang="ts">
  import { provideExpression, type BlessExpressionOptions } from "blessing-ui";
  import {
    BlessAgentPlan,
    BlessAlert,
    BlessBubble,
    BlessButton,
    BlessChatHistory,
    BlessMessage,
    BlessMessageFeedback,
    BlessMessageScroller,
    BlessModelPicker,
    BlessPromptInput,
    BlessReasoning,
    BlessSheet,
    BlessSources,
    BlessStreamingText,
    BlessSuggestions,
    BlessText,
    BlessToolCall,
  } from "blessing-ui";
  import { mockAssistantApi } from "./api";
  import { useAssistant } from "./useAssistant.svelte";

  let { expression, expressionMotion }: BlessExpressionOptions = $props();
  provideExpression(() => ({ expression, expressionMotion }));

  const today = "2026-11-22T10:00:00Z";
  const assistant = useAssistant(mockAssistantApi, () => new Date().toISOString());

  const starters = [
    "How long do I have to return an item?",
    "My parcel is late. What now?",
    "Can I change the address of an order?",
  ];
  let draft = $state("");
  let sheet = $state(false);
  function onSend({ text }: { text: string }) {
    assistant.ask(text);
    draft = "";
  }
</script>

<div class="assistant">
  <aside class="assistant__side">
    <BlessButton variant="outline" class="assistant__new" onclick={assistant.newChat}>
      New chat
    </BlessButton>
    <BlessChatHistory
      selected={assistant.openId}
      chats={assistant.chats}
      now={new Date(today)}
      onselect={assistant.open}
      onrename={assistant.rename}
      onremove={assistant.remove}
    />
  </aside>
  <section class="assistant__main" aria-label="Assistant">
    <header class="assistant__head">
      <BlessButton
        variant="ghost"
        size="sm"
        class="assistant__chats"
        aria-expanded={sheet}
        onclick={() => {
          sheet = true;
        }}
      >
        Chats
      </BlessButton>
      <BlessModelPicker bind:value={assistant.model} models={assistant.models} />
      <BlessButton variant="ghost" size="sm" class="assistant__chats" onclick={assistant.newChat}>
        New chat
      </BlessButton>
    </header>
    {#if assistant.turns.length}
      <BlessMessageScroller class="assistant__thread" height="100%" label="Conversation">
        {#each assistant.turns as t (t.id)}
          <BlessMessage name="You" align="end" compact>
            <BlessBubble variant="outline" align="end">{t.question}</BlessBubble>
          </BlessMessage><BlessMessage name="Assistant" compact>
            <div class="assistant__reply">
              {#if t.thinking}
                <BlessReasoning
                  text={t.thinking}
                  streaming={t.thought === undefined && t.state === "running"}
                  duration={t.thought}
                />
              {/if}
              {#if t.steps.length}
                <BlessAgentPlan steps={t.steps} />
              {/if}
              {#each t.tools as x (x.id)}
                <BlessToolCall {...x} />
              {/each}
              {#if t.text}
                <BlessStreamingText
                  text={t.text}
                  done={t.state !== "running"}
                  class="assistant__text"
                />
              {/if}
              {#if t.state === "stopped"}
                <BlessText as="p" size="sm" muted>You stopped this reply.</BlessText>
              {/if}
              {#if t.state === "failed"}
                <BlessAlert color="danger">{t.error}</BlessAlert>
              {/if}
              {#if t.sources.length}
                <BlessSources sources={t.sources} />
              {/if}
              {#if t.state !== "running"}
                <BlessMessageFeedback
                  copy={t.text || undefined}
                  retry
                  reasons={["Not true", "Not helpful", "Too long"]}
                  onretry={() => {
                    assistant.retry(t.id);
                  }}
                  onfeedback={(f) => assistant.feedback(t.id, f.rating, f.reason)}
                />
              {/if}
            </div>
          </BlessMessage>
        {/each}
      </BlessMessageScroller>
    {:else}
      <div class="assistant__empty">
        <BlessText as="h1" size="lg" weight="light">How can I help?</BlessText>
        <BlessText as="p" muted>I answer from the help center and name my sources.</BlessText>
        <BlessSuggestions items={starters} onselect={(q: string) => assistant.ask(q)} />
      </div>
    {/if}
    <BlessPromptInput
      bind:value={draft}
      class="assistant__prompt"
      busy={assistant.busy}
      labels={{ placeholder: "Ask about orders, returns, or shipping" }}
      onsend={onSend}
      onstop={assistant.stop}
    />
  </section>
  <BlessSheet bind:open={sheet} title="Chats" side="left" size="20rem">
    <BlessChatHistory
      selected={assistant.openId}
      chats={assistant.chats}
      now={new Date(today)}
      onselect={(id) => (assistant.open(id), (sheet = false))}
      onrename={assistant.rename}
      onremove={assistant.remove}
    />
  </BlessSheet>
</div>

<style>
  .assistant {
    display: grid;
    grid-template-columns: 16rem minmax(0, 1fr);
    height: 100%;
    min-height: 560px;
  }
  .assistant__side {
    display: grid;
    grid-template-rows: auto 1fr;
    gap: var(--bless-space-3);
    min-height: 0;
    padding: var(--bless-space-4);
    overflow: auto;
    border-inline-end: var(--bless-border-width) solid var(--bless-color-border);
  }
  .assistant__main {
    display: grid;
    grid-template-rows: auto minmax(0, 1fr) auto;
    min-width: 0;
    min-height: 0;
  }
  .assistant__head {
    display: flex;
    align-items: center;
    gap: var(--bless-space-2);
    padding: var(--bless-space-2) var(--bless-space-4);
    border-bottom: var(--bless-border-width) solid var(--bless-color-border);
  }
  :global(.assistant__chats) {
    display: none;
  }
  :global(.assistant__thread) {
    min-height: 0;
    padding: var(--bless-space-4);
  }
  .assistant__reply {
    display: grid;
    gap: var(--bless-space-3);
    max-width: 44rem;
  }
  :global(.assistant__text) {
    line-height: var(--bless-leading-relaxed, 1.6);
  }
  .assistant__empty {
    display: grid;
    gap: var(--bless-space-3);
    align-content: center;
    justify-items: start;
    max-width: 36rem;
    padding: var(--bless-space-6);
  }
  :global(.assistant__prompt) {
    margin: var(--bless-space-3) var(--bless-space-4) var(--bless-space-4);
  }
  @media (max-width: 760px) {
    .assistant {
      grid-template-columns: minmax(0, 1fr);
    }
    .assistant__side {
      display: none;
    }
    :global(.assistant__chats) {
      display: inline-flex;
    }
    .assistant__head > :global(:last-child) {
      margin-inline-start: auto;
    }
    .assistant__empty {
      padding: var(--bless-space-4);
    }
  }
</style>
