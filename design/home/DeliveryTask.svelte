<script lang="ts">
  import Scene from "../pilot/Scene.svelte";
  import type { Expression } from "../pilot/expression";
  import type { Trial } from "./delivery";
  let {
    payroll,
    id,
    expression,
    trial,
  }: {
    payroll: boolean;
    id: boolean;
    expression: Expression;
    trial: Trial;
  } = $props();
</script>

<main class="stage">
  <h1>
    {#if payroll}
      {id
        ? "Ajukan koreksi jam kerja Rani kepada manajer Anda."
        : "Submit Rani’s corrected hours to your manager."}
    {:else}
      {id
        ? "Anda setuju dengan usulan Maya. Balas pesannya."
        : "You agree with Maya’s edit. Reply to her."}
    {/if}
  </h1>
  <Scene {payroll} art indonesian={id} section={expression} {trial} />
</main>

<style>
  main {
    width: min(94%, 760px);
    margin: 4vh auto;
  }
  h1 {
    font-size: clamp(1.25rem, 4vw, 1.65rem);
    letter-spacing: -0.035em;
    margin-bottom: 20px;
  }
</style>
