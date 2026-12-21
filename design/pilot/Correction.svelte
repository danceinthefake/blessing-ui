<script lang="ts">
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
  let reason = $state("missing");
  let recipient = $state<string | number>("manager");
  let reviewed = $state<boolean | (string | number)[]>(false);
  let include = $state(false);
  let attempted = $state(false);
  const range = "(?:[1-9]|1[0-9]|2[0-4])";
  const valid = $derived(new RegExp("^" + range + "$").test(String(hours)));
  let preview = $state(false);
  const options = $derived([
    { value: "missing", label: id ? "Jam belum tercatat" : "Missing hours" },
    { value: "duplicate", label: id ? "Entri ganda" : "Duplicate entry" },
  ]);
  const hoursLabel = $derived(id ? "Jam kerja" : "Hours worked");
  const audience = $derived(
    recipient === "manager" ? (id ? "Manajer" : "Manager") : id ? "Tim penggajian" : "Payroll team",
  );
</script>

<BlessCard as="article" class="correction" lang={id ? "id" : "en"}>
  {#snippet media()}
    <div class="cover">
      {#if art}<Skyline payroll />{/if}
      <div>
        <p class="kicker">{id ? "Lembar waktu · 16 Juni" : "Timesheet · June 16"}</p>
        <h2>{id ? "Koreksi jam" : "Correct the hours"}</h2>
      </div>
    </div>
  {/snippet}
  <div class="editor">
    <p>
      {id
        ? "Rani bekerja 9 jam. Entri mencatat 25 jam. Periksa koreksi sebelum membagikannya."
        : "Rani worked 9 hours. The entry says 25. Review the correction before you share it."}
    </p>
    <BlessForm
      onsubmit={() => (preview = true)}
      oninvalid={() => {
        attempted = true;
        preview = false;
      }}
      oninput={() => (preview = false)}
    >
      <div class="pair">
        <BlessField
          label={hoursLabel}
          required
          description={id ? "Catatan awal 25 jam." : "Original entry of 25 hours."}
          error={attempted && !valid
            ? id
              ? "Masukkan 1 sampai 24 jam."
              : "Enter 1 to 24 whole hours."
            : undefined}
        >
          <BlessInput
            name="hours"
            bind:value={hours}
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
      <BlessField label={id ? "Catatan" : "Note"}>
        <BlessTextarea name="note" rows={2} bind:value={note} maxlength={180} counter />
      </BlessField>
      <BlessRadioGroup
        label={id ? "Penerima" : "Recipient"}
        orientation="horizontal"
        name="recipient"
        bind:value={recipient}
      >
        <BlessRadio value="manager">{id ? "Manajer" : "Manager"}</BlessRadio>
        <BlessRadio value="payroll">{id ? "Tim penggajian" : "Payroll team"}</BlessRadio>
      </BlessRadioGroup>
      <BlessSwitch name="include" bind:checked={include}>
        {id ? "Sertakan catatan" : "Include note in preview"}
      </BlessSwitch>
      <BlessField
        error={attempted && !reviewed
          ? id
            ? "Periksa jam kerja dahulu."
            : "Review the shift before previewing."
          : undefined}
      >
        <BlessCheckbox name="reviewed" required bind:checked={reviewed}>
          {id ? "Saya sudah memeriksa jam kerja." : "I checked the hours against the shift."}
        </BlessCheckbox>
      </BlessField>
      <div class="actions">
        <BlessButton color="accent" type="submit">
          {id ? "Pratinjau koreksi" : "Preview correction"}
        </BlessButton>
        <span>{id ? "Tidak ada data yang dikirim." : "Nothing will be sent."}</span>
      </div>
    </BlessForm>
    {#if preview}
      <BlessAlert title={id ? "Pratinjau pribadi" : "Private preview"}>
        {hoursLabel}: {hours} · {options.find((item) => item.value === reason)?.label} · {audience}
        <p>{include ? note : id ? "Catatan tetap pribadi." : "Note stays private."}</p>
      </BlessAlert>
    {/if}
  </div>
</BlessCard>
