<script lang="ts">
  import { BlessFormula } from "blessing-ui";

  let formula = $state("price * qty + tax");
  let result = $state<number | null>(null);
  const variables = [
    { name: "price", label: "Price", value: 12.5 },
    { name: "qty", label: "Quantity", value: 4 },
    { name: "tax", label: "Tax", value: 2 },
  ];
</script>

<div class="col">
  <BlessFormula
    bind:value={formula}
    {variables}
    functions={{ vat: (x: number) => x * 0.11 }}
    label="Total formula"
    locale="en"
    onresult={(e) => {
      result = e;
    }}
  />
  <p style="margin: 0">Result for the form: {result ?? "—"}</p>
</div>
