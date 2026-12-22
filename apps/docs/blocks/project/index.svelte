<script lang="ts">
  import { provideExpression, type BlessExpressionOptions } from "blessing-ui";
  import { onMount } from "svelte";

  import {
    BlessAvatar,
    BlessAvatarGroup,
    BlessBadge,
    BlessButton,
    BlessGantt,
    BlessKanban,
    BlessModal,
    BlessProgress,
    BlessShareAccess,
    BlessTabs,
    BlessText,
    BlessToolbar,
    type BlessAccessRole,
    type BlessGanttTask,
    type BlessSharePerson,
  } from "blessing-ui";
  import { mockProjectApi } from "./api";
  import { done, type Board, type Task } from "./domain";

  let { expression, expressionMotion }: BlessExpressionOptions = $props();
  provideExpression(() => ({ expression, expressionMotion }));

  let board = $state<Board>([]);
  let plan = $state<BlessGanttTask[]>([]);
  let people = $state<BlessSharePerson[]>([]);
  onMount(async () => {
    [board, plan, people] = await Promise.all([
      mockProjectApi.board(),
      mockProjectApi.plan(),
      mockProjectApi.people(),
    ]);
  });
  const count = $derived(done(board));
  let tab = $state("board");
  const tabs = [
    { value: "board", label: "Board" },
    { value: "timeline", label: "Timeline" },
  ];
  let sharing = $state(false);
  let linkAccess = $state<"restricted" | BlessAccessRole>("restricted");
  const invite = (email: string, role: BlessAccessRole) =>
    people.push({ id: email, name: email.split("@")[0]!, email, role });
</script>

<div class="project">
  <BlessToolbar class="project__bar">
    {#snippet start()}
      <BlessText as="h2" size="lg" weight="bold" class="project__title">
        Cherry Blessing
      </BlessText>{/snippet}
    {#snippet end()}
      <BlessAvatarGroup
        items={people.map((p) => ({ name: p.name }))}
        max={3}
        size="sm"
      /><BlessButton
        size="sm"
        variant="outline"
        onclick={() => {
          sharing = true;
        }}
      >
        Share
      </BlessButton>{/snippet}
  </BlessToolbar>
  <BlessProgress
    value={count.done}
    max={count.total || 1}
    label="Tasks done"
    showValue
    format={(v, m) => `${v} of ${m}`}
    class="project__progress"
  />
  <BlessTabs bind:value={tab} {tabs} label="Views">
    {#snippet children({ tab: t })}
      {#if t.value === "board"}
        <BlessKanban
          bind:columns={board}
          rowKey={(x: Task) => x.id}
          label="Tasks"
          class="project__board"
        >
          {#snippet card({ item })}
            <div class="project__card">
              <span>{(item as Task).title}</span>
              <span class="project__meta">
                {#if (item as Task).tag}
                  <BlessBadge color="text" variant="outline">{(item as Task).tag}</BlessBadge>
                {/if}
                <BlessAvatar name={(item as Task).assignee} size="xs" />
              </span>
            </div>{/snippet}
        </BlessKanban>
      {:else}
        <BlessGantt bind:tasks={plan} from="2026-11-02" to="2026-12-13" label="Plan" />
      {/if}
    {/snippet}
  </BlessTabs>
  <BlessModal bind:open={sharing} title="Share Cherry Blessing">
    <BlessShareAccess
      bind:people
      bind:linkAccess
      link="https://example.com/projects/cherry-blessing"
      oninvite={invite}
    />
  </BlessModal>
</div>

<style>
  .project {
    display: grid;
    gap: var(--bless-space-4);
    padding: var(--bless-space-6);
  }
  /* a grid item is as wide as its content by default; the board scrolls inside instead */
  .project > :global(*) {
    min-width: 0;
  }
  :global(.project__bar) {
    flex-wrap: wrap;
    gap: var(--bless-space-3);
  }
  :global(.project__title) {
    margin: 0;
  }
  .project__card {
    display: grid;
    gap: var(--bless-space-2);
  }
  .project__meta {
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: var(--bless-space-2);
  }
  :global(.project__board) {
    overflow-x: auto;
  }
  @media (max-width: 700px) {
    .project {
      padding: var(--bless-space-4);
    }
  }
</style>
