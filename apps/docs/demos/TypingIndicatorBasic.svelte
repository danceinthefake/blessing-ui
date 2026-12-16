<script lang="ts">
  import { BlessButton, BlessTypingIndicator } from "blessing-ui";

  const people = ["Eriri", "Utaha", "Megumi", "Michiru"];
  let typing = $state<string[]>(["Eriri"]);
  const toggle = (name: string) =>
    (typing = typing.includes(name) ? typing.filter((n) => n !== name) : [...typing, name]);
</script>

<div class="col">
  <div class="row">
    {#each people as p (p)}
      <BlessButton
        size="sm"
        variant={typing.includes(p) ? "solid" : "outline"}
        aria-pressed={typing.includes(p)}
        onclick={() => {
          toggle(p);
        }}
      >
        {p}
      </BlessButton>
    {/each}
  </div>
  <BlessTypingIndicator names={typing} />
</div>
