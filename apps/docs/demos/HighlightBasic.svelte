<script lang="ts">
  import { BlessHighlight, BlessInput } from "blessing-ui";

  const titles = [
    "Saenai Heroine no Sodatekata",
    "Saenai Heroine no Sodatekata ♭",
    "Saenai Heroine no Sodatekata Fine",
    "Café Terrace and Its Goddesses",
    "Pokémon Concierge",
  ];
  let q = $state("heroine fine");
  const words = $derived(q.toLowerCase().split(/\s+/).filter(Boolean));
  const fold = (s: string) => s.normalize("NFD").replace(/\p{M}/gu, "").toLowerCase();
  const shown = $derived(titles.filter((t) => words.some((w) => fold(t).includes(fold(w)))));
</script>

<div class="col">
  <BlessInput bind:value={q} type="search" aria-label="Search titles" placeholder="Try: cafe" />
  <ul style="margin: 0; padding-inline-start: 1.25rem">
    {#each shown as t (t)}
      <li><BlessHighlight text={t} query={q} /></li>
    {/each}
  </ul>
</div>
