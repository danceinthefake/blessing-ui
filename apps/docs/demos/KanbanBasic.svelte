<script lang="ts">
  import { BlessKanban, type BlessKanbanColumn } from "blessing-ui";

  interface Task {
    id: number;
    title: string;
  }
  let board = $state<BlessKanbanColumn<Task>[]>([
    {
      id: "todo",
      title: "To do",
      items: [
        { id: 1, title: "Write the changelog" },
        { id: 2, title: "Check RTL on the drawer" },
        { id: 3, title: "Update screenshots" },
      ],
    },
    { id: "doing", title: "Doing", limit: 2, items: [{ id: 4, title: "Review the Tour page" }] },
    { id: "done", title: "Done", items: [{ id: 5, title: "Publish 0.1.0" }] },
  ]);
</script>

<div class="col">
  <BlessKanban bind:columns={board} rowKey={(t: Task) => t.id} label="Release board">
    {#snippet card({ item })}
      {(item as Task).title}{/snippet}
  </BlessKanban>
  <small>drag a grip, or focus it, press Space, then the arrow keys; "Doing" holds two cards</small>
</div>
