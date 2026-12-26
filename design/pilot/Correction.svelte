<script lang="ts">
  import { tick } from "svelte";
  import BlessCard from "../../packages/svelte/src/components/BlessCard.svelte";
  import BlessButton from "../../packages/svelte/src/components/BlessButton.svelte";
  import BlessAlert from "../../packages/svelte/src/components/BlessAlert.svelte";
  import BlessForm from "../../packages/svelte/src/components/BlessForm.svelte";
  import BlessField from "../../packages/svelte/src/components/BlessField.svelte";
  import BlessInput from "../../packages/svelte/src/components/BlessInput.svelte";
  import BlessTextarea from "../../packages/svelte/src/components/BlessTextarea.svelte";
  import BlessSelect from "../../packages/svelte/src/components/BlessSelect.svelte";
  import BlessRadioGroup from "../../packages/svelte/src/components/BlessRadioGroup.svelte";
  import BlessRadio from "../../packages/svelte/src/components/BlessRadio.svelte";
  import BlessCheckbox from "../../packages/svelte/src/components/BlessCheckbox.svelte";
  import BlessSwitch from "../../packages/svelte/src/components/BlessSwitch.svelte";
  import { provideExpression } from "./context.ts";
  import type { Expression } from "./expression.ts";
  import Skyline from "./Skyline.svelte";

  let {
    section,
    component,
    override,
    indonesian: id,
    art,
  }: {
    section?: Expression;
    component?: Expression;
    override?: boolean;
    indonesian: boolean;
    art: boolean;
  } = $props();
  provideExpression(() => ({ expression: section }));
  let hours = $state<string | number>("25");
  let note = $state("");
  let reason = $state("total");
  let recipient = $state<string | number>("manager");
  let reviewed = $state<boolean | (string | number)[]>(false);
  let include = $state(false);
  let attempted = $state(false);
  let hoursTouched = $state(false);
  let reviewTouched = $state(false);
  let result = $state<ReturnType<typeof BlessAlert>>();
  const previewId = $props.id();
  const range = "(?:[1-9]|1[0-9]|2[0-4])";
  const valid = $derived(new RegExp("^" + range + "$").test(String(hours)));
  let preview = $state(false);
  const options = $derived([
    { value: "total", label: id ? "Total jam salah" : "Incorrect total" },
    { value: "duplicate", label: id ? "Entri ganda" : "Duplicate entry" },
  ]);
  const hoursLabel = $derived(id ? "Jam kerja" : "Hours worked");
  const audience = $derived(
    recipient === "manager" ? (id ? "Manajer" : "Manager") : id ? "Tim penggajian" : "Payroll team",
  );

  const previewNote = $derived.by(() => {
    if (!note.trim()) return id ? "Tidak ada catatan." : "No note added.";
    if (include) return note;
    return id ? "Catatan tetap pribadi." : "Note stays private.";
  });

  async function showPreview() {
    preview = true;
    await tick();
    result?.focus();
  }
</script>

<BlessCard as="article" class="correction" lang={id ? "id" : "en"}>
  {#snippet media()}
    <div class="cover">
      {#if art}<Skyline payroll />{/if}
      <div>
        <p class="kicker">{id ? "Lembar waktu Rani, 16 Juni" : "Rani’s timesheet for June 16"}</p>
        <h2>{id ? "Koreksi jam" : "Correct the hours"}</h2>
      </div>
    </div>
  {/snippet}
  <div class="editor">
    <BlessForm
      onsubmit={showPreview}
      oninvalid={() => {
        attempted = true;
        preview = false;
      }}
      oninput={() => (preview = false)}
    >
      <div class="correction-group">
        <div class="pair">
          <BlessField
            label={hoursLabel}
            required
            description={id
              ? "Rani bekerja 9 jam. Tercatat 25 jam."
              : "Rani worked 9 hours. The entry says 25."}
            error={(attempted || hoursTouched) && !valid
              ? id
                ? "Masukkan jam bulat dari 1 sampai 24."
                : "Enter 1 to 24 whole hours."
              : undefined}
          >
            <BlessInput
              name="hours"
              bind:value={hours}
              onchange={() => (reviewed = false)}
              onblur={() => (hoursTouched = true)}
              required
              inputmode="numeric"
              pattern={range}
              expression={component}
              expressionMotion={override}
            />
          </BlessField>
          <BlessField label={id ? "Alasan" : "Reason"}>
            <BlessSelect name="reason" {options} bind:value={reason} />
          </BlessField>
        </div>
        <BlessField
          error={(attempted || reviewTouched) && !reviewed
            ? id
              ? "Periksa jam kerja, lalu centang kotak ini."
              : "Check the hours against the shift, then tick the box."
            : undefined}
        >
          <BlessCheckbox
            name="reviewed"
            onblur={() => (reviewTouched = true)}
            required
            bind:checked={reviewed}
          >
            {id ? "Saya sudah memeriksa jam kerja." : "I checked the hours against the shift."}
          </BlessCheckbox>
        </BlessField>
      </div>
      <div class="correction-group">
        <BlessRadioGroup
          label={id ? "Penerima" : "Recipient"}
          orientation="horizontal"
          name="recipient"
          bind:value={recipient}
        >
          <BlessRadio value="manager">{id ? "Manajer" : "Manager"}</BlessRadio>
          <BlessRadio value="payroll">{id ? "Tim penggajian" : "Payroll team"}</BlessRadio>
        </BlessRadioGroup>
        <div class="note-choice">
          <BlessField label={id ? "Catatan (opsional)" : "Note (optional)"}>
            <BlessTextarea name="note" rows={2} bind:value={note} maxlength={180} counter />
          </BlessField>
          <BlessSwitch name="include" bind:checked={include}>
            {id ? "Sertakan catatan dalam pratinjau" : "Include note in preview"}
          </BlessSwitch>
        </div>
      </div>
      <div class="actions">
        <BlessButton color="accent" type="submit">
          {id ? "Pratinjau koreksi" : "Preview correction"}
        </BlessButton>
        <span>{id ? "Tidak ada data yang dikirim." : "Nothing will be sent."}</span>
      </div>
    </BlessForm>
    {#if preview}
      <BlessAlert
        bind:this={result}
        live="none"
        tabindex={-1}
        role="region"
        aria-label={id ? "Pratinjau pribadi" : "Private preview"}
        aria-describedby={previewId}
        title={id ? "Pratinjau pribadi" : "Private preview"}
      >
        <div id={previewId}>
          <p>
            {id
              ? `Jam kerja Rani akan berubah dari 25 menjadi ${hours} jam.`
              : `Rani’s hours would change from 25 to ${hours}.`}
          </p>
          <dl>
            <dt>{id ? "Alasan" : "Reason"}</dt>
            <dd>{options.find((item) => item.value === reason)?.label}</dd>
            <dt>{id ? "Penerima" : "Recipient"}</dt>
            <dd>{audience}</dd>
            <dt>{id ? "Catatan" : "Note"}</dt>
            <dd>{previewNote}</dd>
          </dl>
        </div>
      </BlessAlert>
    {/if}
  </div>
</BlessCard>
