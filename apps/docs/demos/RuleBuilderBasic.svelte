<script lang="ts">
  import { BlessRuleBuilder, type BlessRule } from "blessing-ui";

  const triggers = [
    { id: "door", label: "the studio door opens" },
    { id: "motion", label: "there is motion in the hall" },
    { id: "time", label: "it is 22:00" },
  ];
  const conditions = [
    { id: "rec", label: "the on air sign is on" },
    { id: "away", label: "nobody is home" },
  ];
  const actions = [
    { id: "notify", label: "send me a notice" },
    { id: "light", label: "turn on the hall light" },
    { id: "ac", label: "turn off the air conditioner" },
    { id: "lock", label: "lock the front door" },
  ];
  let rule = $state<BlessRule>({ when: "door", if: ["rec"], then: ["notify"] });
  let saved = $state<BlessRule>();
</script>

<BlessRuleBuilder
  bind:value={rule}
  {triggers}
  {conditions}
  {actions}
  onsave={(r) => (saved = r)}
/>{#if saved}
  <pre style="white-space: pre-wrap; overflow-wrap: anywhere">{JSON.stringify(saved, null, 2)}</pre>
{/if}
