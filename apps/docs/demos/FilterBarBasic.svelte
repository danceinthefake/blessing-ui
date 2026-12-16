<script lang="ts">
  import {
    BlessFilterBar,
    BlessText,
    type BlessQueryField,
    type BlessQueryRule,
  } from "blessing-ui";

  const fields: BlessQueryField[] = [
    { name: "title", label: "Title" },
    {
      name: "status",
      label: "Status",
      type: "select",
      options: [
        { value: "live", label: "Live" },
        { value: "draft", label: "Draft" },
        { value: "scheduled", label: "Scheduled" },
      ],
    },
    { name: "plays", label: "Plays", type: "number" },
    { name: "published", label: "Published", type: "date" },
  ];
  let rules = $state<BlessQueryRule[]>([
    { field: "status", op: "eq", value: "live" },
    { field: "plays", op: "gt", value: "1000" },
  ]);
  const json = $derived(JSON.stringify(rules));
</script>

<div>
  <BlessFilterBar bind:rules {fields} />
  <BlessText as="p" size="xs" style="margin-top: 12px; font-family: var(--bless-font-mono)">
    {json}
  </BlessText>
</div>
