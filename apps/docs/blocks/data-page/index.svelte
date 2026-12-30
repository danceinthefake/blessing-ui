<script lang="ts">
  import { provideExpression, type BlessExpressionOptions } from "blessing-ui";
  import { onMount } from "svelte";

  import {
    BlessBadge,
    BlessBreadcrumb,
    BlessButton,
    BlessDataTable,
    BlessText,
    BlessToggle,
    BlessToggleGroup,
    useToast,
    type BlessDataColumn,
  } from "blessing-ui";
  import { statusColor, type Member, type Status } from "./domain";
  import { mockMemberApi } from "./api";

  let { expression, expressionMotion }: BlessExpressionOptions = $props();
  provideExpression(() => ({ expression, expressionMotion }));

  let rows = $state<Member[]>([]);
  let loading = $state(true);
  onMount(async () => {
    rows = await mockMemberApi.list();
    loading = false;
  });
  let status = $state<Status | "all">("all");
  const filtered = $derived(rows.filter((r) => status === "all" || r.status === status));
  let selected = $state<Member[]>([]);
  let table = $state<{ getState(): { selected: Set<unknown> } }>();
  const toastApi = useToast();
  // remove at once and offer the way back, rather than asking first
  function removeSelected() {
    const gone = selected;
    const before = rows;
    rows = rows.filter((r) => !gone.includes(r));
    table?.getState().selected.clear();
    selected = [];
    toastApi.toast({
      title: `Removed ${gone.length} ${gone.length === 1 ? "member" : "members"}`,
      action: { label: "Undo", onClick: () => (rows = before) },
    });
  }
  const columns: BlessDataColumn<Member>[] = [
    { key: "name", label: "Name", sortable: true, header: true },
    { key: "email", label: "Email", hideable: true },
    { key: "role", label: "Role", sortable: true },
    { key: "status", label: "Status", sortable: true },
    { key: "joined", label: "Joined", sortable: true, align: "right", hideable: true },
  ];
  const filters: { value: Status | "all"; label: string }[] = [
    { value: "all", label: "All" },
    { value: "active", label: "Active" },
    { value: "invited", label: "Invited" },
    { value: "suspended", label: "Suspended" },
  ];
</script>

<div class="members">
  <BlessBreadcrumb items={[{ label: "Workspace", href: "#" }, { label: "Members" }]} />
  <div class="members__head">
    <div>
      <BlessText as="h1" size="lg" weight="light">Members</BlessText>
      <BlessText as="p" size="sm" muted>{rows.length} people in this workspace</BlessText>
    </div>
    <BlessButton>Invite</BlessButton>
  </div>
  <BlessDataTable
    bind:this={table}
    onselected={(picked) => (selected = picked)}
    {columns}
    rows={filtered}
    rowKey="id"
    pageSize={6}
    selectable
    searchable
    searchKeys={["name", "email"]}
    searchPlaceholder="Search name or email"
    {loading}
    caption="Members"
  >
    {#snippet toolbar()}
      <!-- pressing the active filter again clears a single group; cleared means All --><BlessToggleGroup
        bind:value={() => status, (v) => (status = Array.isArray(v) ? "all" : (v ?? "all"))}
        label="Filter by status"
      >
        {#each filters as f (f.value)}
          <BlessToggle value={f.value} size="sm">{f.label}</BlessToggle>
        {/each}
      </BlessToggleGroup><!-- the count is a status, so selecting a row is heard -->
      <span role="status" class="members__count">
        {selected.length ? `${selected.length} selected` : ""}
      </span>
      {#if selected.length}
        <div class="members__bulk">
          <BlessButton size="sm" variant="outline">Change role</BlessButton>
          <BlessButton size="sm" variant="outline" color="danger" onclick={removeSelected}>
            Remove
          </BlessButton>
        </div>
      {/if}
    {/snippet}
    {#snippet cell({ column, value, row })}
      {#if column.key === "status"}
        <BlessBadge color={statusColor[value as Status]}>
          {filters.find((filter) => filter.value === value)?.label}
        </BlessBadge>{:else}{value}
      {/if}
    {/snippet}
  </BlessDataTable>
</div>

<style>
  .members {
    padding: var(--bless-space-6);
  }
  .members__head {
    display: flex;
    align-items: flex-start;
    justify-content: space-between;
    gap: var(--bless-space-4);
    margin: var(--bless-space-4) 0 var(--bless-space-6);
  }
  .members__count {
    font-size: var(--bless-text-sm);
  }
  .members__bulk {
    display: flex;
    align-items: center;
    gap: var(--bless-space-2);
  }
</style>
