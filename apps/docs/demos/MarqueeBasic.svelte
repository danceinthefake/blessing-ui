<script lang="ts">
  import { BlessBadge, BlessMarquee } from "blessing-ui";

  const names = [
    "Svelte 5",
    "Elixir",
    "Phoenix",
    "Tiptap",
    "Vite",
    "pnpm",
    "Cloudflare",
    "Playwright",
  ];
</script>

<div class="col" style="max-width: 560px">
  <BlessMarquee label="Built with" speed={50}>
    {#each names as n (n)}
      <BlessBadge>{n}</BlessBadge>
    {/each}
  </BlessMarquee>
  <BlessMarquee label="Built with, the other way" reverse speed={30} controls={false}>
    {#each names as n (n)}
      <a href="#marquee">{n}</a>
    {/each}
  </BlessMarquee>
</div>
