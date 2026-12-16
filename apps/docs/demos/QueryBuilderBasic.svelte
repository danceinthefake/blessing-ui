<script lang="ts">
  import { BlessQueryBuilder, type BlessQueryField, type BlessQueryGroup } from "blessing-ui";

  const fields: BlessQueryField[] = [
    { name: "title", label: "Title" },
    { name: "episodes", label: "Episodes", type: "number" },
    { name: "aired", label: "Aired", type: "date" },
    {
      name: "studio",
      label: "Studio",
      type: "select",
      options: [
        { value: "a1", label: "A-1 Pictures" },
        { value: "clover", label: "CloverWorks" },
      ],
    },
  ];
  let query = $state<BlessQueryGroup>({
    match: "all",
    rules: [
      { field: "studio", op: "eq", value: "a1" },
      {
        match: "any",
        rules: [
          { field: "episodes", op: "gte", value: "12" },
          { field: "aired", op: "gt", value: "2015-01-01" },
        ],
      },
    ],
  });
</script>

<div class="col" style="max-width: 44rem">
  <BlessQueryBuilder bind:value={query} {fields} />
  <pre
    style="margin: 0; font-size: 12px; white-space: pre-wrap; overflow-wrap: anywhere">{JSON.stringify(
      query,
    )}</pre>
</div>
