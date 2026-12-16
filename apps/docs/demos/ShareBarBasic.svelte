<script lang="ts">
  import { BlessShareBar } from "blessing-ui";

  const url = "https://example.com/episodes/41";
  let last = $state("");
</script>

<BlessShareBar
  {url}
  title="Episode 41: the final edit"
  targets={[
    { label: "Email", href: `mailto:?subject=Episode%2041&body=${encodeURIComponent(url)}` },
  ]}
  onshared={(how) => (last = how)}
/>{#if last}
  <p style="margin-top: 12px">Shared by: {last}</p>
{/if}
