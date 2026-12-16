<script lang="ts">
  // Calm motion for the whole site: data-motion="calm" on <html>, saved in localStorage.
  // The head script in config.ts restores it before the first paint.
  import { onMount } from "svelte";
  import { BlessToggle, BlessTooltip } from "blessing-ui";

  let { lang = "en" }: { lang?: string } = $props();
  let calm = $state(false);
  let ready = $state(false);

  onMount(() => {
    calm = document.documentElement.dataset.motion === "calm";
    ready = true;
  });

  $effect(() => {
    const on = calm;
    if (!ready) return;
    if (on) document.documentElement.dataset.motion = "calm";
    else delete document.documentElement.dataset.motion;
    try {
      if (on) localStorage.setItem("bless-motion", "calm");
      else localStorage.removeItem("bless-motion");
    } catch {}
  });
</script>

<BlessTooltip
  placement="bottom"
  text={lang === "id"
    ? "Gerak tenang: animasi di situs ini memudar saja, tanpa bergeser"
    : "Calm motion: animations on this site only fade, with no movement"}
>
  <BlessToggle bind:pressed={calm} size="sm" class="nav-calm">
    {lang === "id" ? "Tenang" : "Calm"}
  </BlessToggle>
</BlessTooltip>
