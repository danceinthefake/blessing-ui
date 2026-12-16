<script lang="ts">
  import { onDestroy } from "svelte";

  import { BlessAgentPlan, BlessButton, type BlessPlanStep } from "blessing-ui";

  const titles = [
    "Read the transcript of episode 41",
    "Find the chapters",
    "Write the show notes",
    "Make three social clips",
    "Post the notes to the website",
  ];
  const start = (): BlessPlanStep[] =>
    titles.map((title, id) => ({ id, title, status: "pending" }));
  let steps = $state(start());
  let busy = $state(false);
  let timer: ReturnType<typeof setInterval> | undefined;

  // a stand-in for an agent: one step a second, and the last step fails
  function run() {
    clearInterval(timer);
    steps = start();
    busy = true;
    let i = 0;
    steps[0]!.status = "running";
    timer = setInterval(() => {
      const s = steps[i]!;
      if (i === 3) s.detail = "3 clips, 45 seconds each";
      if (i === titles.length - 1) {
        s.status = "failed";
        s.detail = "The website asked for a new login";
        busy = false;
        return clearInterval(timer);
      }
      s.status = "done";
      steps[++i]!.status = "running";
    }, 1000);
  }
  onDestroy(() => clearInterval(timer));
</script>

<div style="max-width: 480px">
  <BlessButton
    size="sm"
    variant="outline"
    disabled={busy}
    style="margin-bottom: 16px"
    onclick={run}
  >
    Run the plan
  </BlessButton>
  <BlessAgentPlan {steps} title="Publish episode 41" />
</div>
