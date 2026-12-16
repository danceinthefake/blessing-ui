<script lang="ts">
  import { BlessCheckAnswers, type BlessAnswerGroup } from "blessing-ui";

  const groups: BlessAnswerGroup[] = [
    {
      title: "About the business",
      rows: [
        { key: "name", label: "Name of the business", value: "Bunyi Studio" },
        { key: "kind", label: "Kind of business", value: "Recording studio" },
        {
          key: "address",
          label: "Address",
          value: ["Jl. Kemang Raya 12", "Jakarta Selatan 12730"],
        },
      ],
    },
    {
      title: "About you",
      rows: [
        { key: "owner", label: "Full name", value: "Ana Putri" },
        { key: "phone", label: "Phone", value: "+62 812 3456 7890" },
        { key: "email", label: "Email", value: "" },
      ],
    },
  ];
  let changing = $state("");
  let sent = $state(false);
</script>

<BlessCheckAnswers
  {groups}
  declaration="I confirm that the answers are true. A false answer can end the permit."
  onchange={(e) => {
    changing = e;
  }}
  onsubmit={() => {
    sent = true;
  }}
/>{#if changing}
  <div style="margin-top: 12px">Back to the question: {changing}</div>
{/if}
{#if sent}
  <div style="margin-top: 12px">Sent.</div>
{/if}
