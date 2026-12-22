<script lang="ts">
  import { provideExpression, type BlessExpressionOptions } from "blessing-ui";
  import { onMount, tick } from "svelte";

  import {
    BlessDowntimePicker,
    BlessProductionCounter,
    BlessQualityCheck,
    BlessSheet,
    BlessText,
    BlessWorkInstructions,
    BlessWorkOrderCard,
    type BlessQualityResult,
    useToast,
  } from "blessing-ui";
  import { mockStationApi } from "./api";
  import { count, type Job } from "./domain";

  let { expression, expressionMotion }: BlessExpressionOptions = $props();
  provideExpression(() => ({ expression, expressionMotion }));

  let job = $state<Job>();
  onMount(async () => (job = await mockStationApi.job()));

  // one unit: follow the steps, then check it; the check counts it and starts the next unit
  let phase = $state<"steps" | "check">("steps");
  let step = $state(0);
  let results = $state<BlessQualityResult>({});
  let checkTitle = $state<HTMLElement>();
  function packed() {
    phase = "check";
    tick().then(() => checkTitle?.focus());
  }
  const toastApi = useToast();
  async function checked(unit: BlessQualityResult, passed: boolean) {
    if (!job) return;
    job.order = count(job.order, passed);
    await mockStationApi.report(unit, passed);
    toastApi.toast({
      title: passed ? "Unit good" : "Unit to scrap",
      color: passed ? "success" : "warning",
    });
    results = {};
    step = 0;
    phase = "steps";
  }

  let stopping = $state(false);
  let reason = $state<string>();
  async function stop(r: string, note: string) {
    if (!job) return;
    job.order.state = "paused";
    stopping = false;
    await mockStationApi.stop(r, note);
  }
</script>

{#if job}
  <div class="station">
    <aside class="station__order">
      <BlessWorkOrderCard
        number={job.order.number}
        product={job.order.product}
        target={job.order.target}
        done={job.order.good}
        station={job.order.station}
        due={job.order.due}
        state={job.order.state}
        onpause={() => {
          reason = undefined;
          stopping = true;
        }}
        onstart={() => {
          if (job) job.order.state = "running";
        }}
        onfinish={() => {
          if (job) job.order.state = "done";
        }}
      />
      <BlessProductionCounter
        bind:good={job.order.good}
        bind:scrap={job.order.scrap}
        target={job.order.target}
      />
    </aside>
    <main class="station__work">
      {#if job.order.state === "done"}
        <BlessText as="p" size="lg" weight="bold">
          Order done. Take the next order from the board.
        </BlessText>
      {:else if job.order.state !== "running"}
        <BlessText as="p" size="md">
          The line is stopped. Press Start on the order to go on.
        </BlessText>
      {:else if phase === "steps"}
        <BlessWorkInstructions
          bind:value={step}
          job={`${job.order.product} · ${job.order.number}`}
          steps={job.steps}
          onfinish={packed}
        />
      {:else}
        <section aria-labelledby="station-check">
          <h2 id="station-check" bind:this={checkTitle} tabindex="-1" class="station__h">
            Check this unit
          </h2>
          <BlessQualityCheck bind:value={results} items={job.checks} onsubmit={checked} />
        </section>
      {/if}
    </main>
    <BlessSheet bind:open={stopping} side="right" title="Why did the line stop?">
      <BlessDowntimePicker
        bind:value={reason}
        reasons={job.reasons}
        machine={job.order.station}
        onsave={stop}
      />
    </BlessSheet>
  </div>
{/if}

<style>
  .station {
    display: grid;
    grid-template-columns: minmax(240px, 1fr) minmax(0, 2fr);
    gap: var(--bless-space-6);
    padding: var(--bless-space-6);
    align-items: start;
  }
  .station__order,
  .station__work {
    display: grid;
    gap: var(--bless-space-4);
    min-width: 0;
  }
  .station__h {
    margin: 0 0 var(--bless-space-3);
    font-family: var(--bless-font-sans);
    font-size: var(--bless-text-lg);
  }
  .station__h:focus {
    outline: none;
  }
  @media (max-width: 760px) {
    .station {
      grid-template-columns: minmax(0, 1fr);
      padding: var(--bless-space-4);
    }
  }
</style>
