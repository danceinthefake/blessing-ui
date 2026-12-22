<script lang="ts">
  import { provideExpression, type BlessExpressionOptions } from "blessing-ui";
  import { onMount, tick } from "svelte";

  import {
    BlessAvatar,
    BlessBadge,
    BlessButton,
    BlessEmailComposer,
    BlessEmailView,
    BlessEmpty,
    BlessIndicator,
    BlessItem,
    BlessModal,
    BlessToolbar,
    useToast,
    type BlessEmailDraft,
  } from "blessing-ui";
  import { replyDraft, type Mail } from "./domain";
  import { me, mockMailApi } from "./api";

  let { expression, expressionMotion }: BlessExpressionOptions = $props();
  provideExpression(() => ({ expression, expressionMotion }));

  let mails = $state<Mail[]>([]);
  let openId = $state<number | null>(null);
  const open = $derived(mails.find((m) => m.id === openId) ?? null);
  let loaded = $state(false);
  onMount(async () => {
    mails = await mockMailApi.list();
    loaded = true;
  });
  // On a phone the pane replaces the list: send focus to the message, and back to its row after.
  let mail = $state<{ focus(): void }>();
  let list = $state<HTMLElement>();
  function read(m: Mail) {
    m.unread = false;
    openId = m.id;
    tick().then(() => mail?.focus());
  }
  const toastApi = useToast();
  // archive and delete act at once and offer Undo; focus goes to the row that took its place
  function drop(verb: "Archived" | "Deleted") {
    const i = mails.findIndex((m) => m.id === openId);
    if (i < 0) return;
    const before = [...mails];
    mails.splice(i, 1);
    openId = null;
    toastApi.toast({
      title: `${verb} 1 message`,
      action: { label: "Undo", onClick: () => (mails = before) },
    });
    tick().then(() => {
      const rows = list?.querySelectorAll<HTMLElement>("li > *") ?? [];
      rows[Math.min(i, rows.length - 1)]?.focus();
    });
  }
  let writing = $state(false);
  let draft = $state<BlessEmailDraft>({ to: [], cc: [], subject: "", body: "" });
  function reply(all: boolean) {
    draft = replyDraft(open!, me.email, all);
    writing = true;
  }
  async function onSend(d: BlessEmailDraft) {
    await mockMailApi.send(d);
    writing = false;
    toastApi.toast({ title: `Sent to ${d.to.join(", ")}`, color: "success" });
  }
  function back() {
    const i = mails.findIndex((m) => m.id === openId);
    openId = null;
    tick().then(() => list?.querySelectorAll<HTMLElement>("li > *")[i]?.focus());
  }
</script>

<div class="inbox" class:inbox--open={!!open}>
  {#if loaded && !mails.length}
    <BlessEmpty
      class="inbox__list"
      title="Inbox zero"
      description="Every message is archived or deleted."
      variant="plain"
    />
  {:else}
    <ul bind:this={list} role="list" class="inbox__list" aria-label="Inbox">
      {#each mails as m (m.id)}
        <li>
          <BlessItem
            title={m.subject}
            description={m.preview}
            size="sm"
            variant={m.id === openId ? "surface" : "plain"}
            button
            aria-current={m.id === openId ? "true" : undefined}
            onclick={() => {
              read(m);
            }}
          >
            {#snippet media()}
              <BlessIndicator value={m.unread} label={m.unread ? "Unread" : undefined}>
                <BlessAvatar name={m.from.name} size="sm" />
              </BlessIndicator>{/snippet}
            {#snippet titleSlot()}
              <span class="inbox__from" class:inbox__from--unread={m.unread}>{m.from.name}</span>
              <span class="inbox__time">{m.time}</span>{/snippet}
            {#snippet actions()}
              {#if m.tag}
                <BlessBadge color="text">{m.tag}</BlessBadge>
              {/if}
            {/snippet}
          </BlessItem>
        </li>
      {/each}
    </ul>
  {/if}
  <div class="inbox__pane">
    {#if open}
      <BlessToolbar>
        {#snippet start()}
          <BlessButton size="sm" variant="ghost" class="inbox__back" onclick={back}>
            <span aria-hidden="true">←</span>
            Back
          </BlessButton>{/snippet}
        {#snippet end()}
          <BlessButton
            size="sm"
            variant="ghost"
            onclick={() => {
              drop("Archived");
            }}
          >
            Archive
          </BlessButton><BlessButton
            size="sm"
            variant="ghost"
            color="danger"
            onclick={() => {
              drop("Deleted");
            }}
          >
            Delete
          </BlessButton>{/snippet}
      </BlessToolbar><BlessEmailView
        bind:this={mail}
        subject={open.subject}
        from={open.from}
        to={open.to}
        cc={open.cc}
        date={open.date}
        body={open.body}
      >
        {#snippet actions()}
          <BlessButton
            size="sm"
            onclick={() => {
              reply(false);
            }}
          >
            Reply
          </BlessButton>{#if open.to.length + (open.cc?.length ?? 0) > 1}
            <BlessButton
              size="sm"
              variant="outline"
              onclick={() => {
                reply(true);
              }}
            >
              Reply to all
            </BlessButton>
          {/if}
        {/snippet}
      </BlessEmailView>
    {:else}
      <BlessEmpty
        title="Nothing selected"
        description="Pick a message from the list."
        variant="plain"
      />
    {/if}
  </div>
  <BlessModal bind:open={writing} title="Reply" size="md">
    <BlessEmailComposer
      bind:value={draft}
      onsend={onSend}
      ondiscard={() => {
        writing = false;
      }}
    />
  </BlessModal>
</div>

<style>
  /* focus lands on the subject so the message is read; it is not a control */
  .inbox__pane :global(.bless-email__subject:focus) {
    outline: none;
  }
  .inbox {
    display: grid;
    grid-template-columns: minmax(240px, 1fr) 2fr;
    min-height: 100%;
  }
  :global(.inbox__list) {
    margin: 0;
    padding: 0;
    list-style: none;
    overflow: auto;
    border-inline-end: var(--bless-border-width) solid var(--bless-color-border);
  }
  .inbox__from {
    font-weight: var(--bless-font-weight-normal);
  }
  .inbox__from--unread {
    font-weight: var(--bless-font-weight-bold);
  }
  .inbox__time {
    float: right;
    color: var(--bless-color-text-muted);
    font-size: var(--bless-text-2xs);
  }
  .inbox__pane {
    padding: var(--bless-space-4) var(--bless-space-6);
  }
  :global(.inbox__back) {
    display: none;
  }
  @media (max-width: 800px) {
    .inbox {
      grid-template-columns: 1fr;
    }
    .inbox--open :global(.inbox__list),
    .inbox:not(.inbox--open) .inbox__pane {
      display: none;
    }
    :global(.inbox__list) {
      border-inline-end: 0;
    }
    :global(.inbox__back) {
      display: inline-flex;
    }
  }
</style>
