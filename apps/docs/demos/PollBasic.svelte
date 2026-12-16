<script lang="ts">
  import { BlessPoll } from "blessing-ui";

  let voted = $state<string>();
  let options = $state([
    { value: "tabs", label: "Tabs", votes: 18 },
    { value: "spaces", label: "Spaces", votes: 14 },
    { value: "either", label: "Either, if the formatter runs", votes: 9 },
  ]);
  // the server counts the vote. Here we add it to the list by hand.
  function onVote(v: string) {
    const o = options.find((x) => x.value === v);
    if (o) o.votes++;
  }
</script>

<div class="row" style="align-items: flex-start">
  <BlessPoll bind:voted question="Tabs or spaces?" {options} onvote={onVote} />
  <BlessPoll question="Closed poll" closed {options} />
</div>
