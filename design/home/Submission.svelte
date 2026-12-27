<script module lang="ts">
  type Correction = { hours: number; reason: { en: string; id: string } };
  export type Receipt = Correction & { attempts: number; saves: number };
</script>

<script lang="ts">
  import type { BlockView } from "./block-view";
  import BlessButton from "../../packages/svelte/src/components/BlessButton.svelte";
  import type { BlessExpression } from "../../packages/svelte/src/runes/useExpression.svelte";

  let {
    scenario = $bindable(),
    indonesian,
    hours,
    reason,
    expression,
    onreview,
  }: {
    scenario: BlockView["scenario"];
    indonesian: boolean;
    hours: number;
    reason: Correction["reason"];
    expression: BlessExpression | undefined;
    onreview: (receipt: Receipt) => void;
  } = $props();
  const statusId = $props.id();
  let saved = $state<Correction[]>([]);
  let attempts = $state<Correction[]>([]);
  let inbox = $state<Correction>();
  let confirmed = $state(false);
  const phase = $derived(!saved.length ? "draft" : confirmed ? "received" : scenario);
  const copy = $derived(
    indonesian
      ? {
          draft: [
            "Simpan dan ajukan",
            "Bayu akan menerima laporan " + hours + " jam beserta alasan koreksi.",
          ],
          pending: [
            "Selesaikan simulasi",
            "Koreksi tersimpan. Pengajuan sedang dikirim. Selesaikan simulasi untuk memeriksa penerimaan.",
          ],
          failed: [
            "Kirim ulang",
            "Koreksi tersimpan. Bayu belum menerima pengajuan. Kirim ulang tanpa mengubah jam kerja.",
          ],
          unknown: [
            "Periksa pengiriman",
            "Koreksi tersimpan. Konfirmasi belum diterima. Periksa pengajuan pertama sebelum mengirim lagi.",
          ],
          received: [
            "Tinjau sebagai Bayu",
            "Bayu sudah menerima laporan " + hours + " jam. Persetujuan masih tertunda.",
          ],
        }
      : {
          draft: [
            "Save and submit",
            "Bayu will receive your " + hours + " hours and the reason for the correction.",
          ],
          pending: [
            "Finish delivery",
            "Correction saved. Submission in progress. Finish the simulation to confirm delivery.",
          ],
          failed: [
            "Retry submission",
            "Correction saved. Bayu didn’t receive the request. Retry sends the saved hours again.",
          ],
          unknown: [
            "Check delivery",
            "Correction saved. The receipt is missing. Check the original submission before sending again.",
          ],
          received: [
            "Review as Bayu",
            "Bayu received your timesheet for " + hours + " hours. Approval is pending.",
          ],
        },
  );
  function advance() {
    if (phase === "draft") {
      saved.push({ hours, reason });
      submit(saved[0]!);
      return;
    }
    if (phase === "failed") return submit(saved[0]!);
    if (phase === "pending") return deliver(attempts[0]!);
    if (phase === "unknown") {
      confirmed = inbox === saved[0];
      return;
    }
    if (inbox) onreview({ ...inbox, attempts: attempts.length, saves: saved.length });
  }
  function submit(correction: Correction) {
    attempts.push(correction);
    if (scenario === "failed" && attempts.length === 1) return;
    if (scenario === "pending") return;
    deliver(correction);
  }
  function deliver(correction: Correction) {
    inbox = correction;
    confirmed = scenario !== "unknown";
  }
</script>

<div class="submission">
  <strong>{indonesian ? "Pengajuan jam kerja Rina" : "Rina’s timesheet submission"}</strong>
  <h2>{indonesian ? "Apakah Bayu sudah menerimanya?" : "Did Bayu get it?"}</h2>
  {#if phase === "draft"}
    <label>
      {indonesian ? "Simulasi" : "Simulate"}
      <select bind:value={scenario}>
        <option value="failed">{indonesian ? "Pengajuan gagal" : "Submission fails"}</option>
        <option value="unknown">{indonesian ? "Konfirmasi hilang" : "Confirmation lost"}</option>
        <option value="pending">{indonesian ? "Tahan pengiriman" : "Hold submission"}</option>
      </select>
    </label>
  {/if}
  <dl>
    <div>
      <dt>{indonesian ? "Koreksi tersimpan" : "Saved corrections"}</dt>
      <dd>{saved.length}</dd>
    </div>
    <div>
      <dt>{indonesian ? "Percobaan kirim" : "Submission attempts"}</dt>
      <dd>{attempts.length}</dd>
    </div>
  </dl>
  <p id={statusId} role="status" class="status">{copy[phase][1]}</p>
  <BlessButton {expression} aria-describedby={statusId} color="accent" onclick={advance}>
    {copy[phase][0]}
  </BlessButton>
</div>

<style>
  strong,
  label {
    font-size: 0.875rem;
    font-weight: 650;
  }
  strong {
    color: var(--pink);
  }
  h2 {
    font: normal clamp(2rem, 3vw, 3rem)/1.1 var(--serif);
    letter-spacing: -0.04em;
    margin: 12px 0 20px;
  }
  label,
  dl > div {
    display: flex;
    align-items: center;
    gap: 8px;
    justify-content: space-between;
    flex-wrap: wrap;
  }
  select {
    min-height: 44px;
    max-width: 100%;
    border: 1px solid var(--edge-color);
    border-radius: 12px;
    padding: 8px;
  }
  dl {
    margin: 20px 0;
    font-size: 0.875rem;
  }
  dl > div {
    padding: 12px 0;
    border-bottom: 1px solid var(--line);
  }
  dd {
    margin: 0;
    font-weight: 700;
    font-variant-numeric: tabular-nums;
  }
  .status {
    margin-bottom: 20px;
  }
</style>
