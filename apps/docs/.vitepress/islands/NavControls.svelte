<script lang="ts">
  // The mood, palette, and Calm controls at the end of the nav bar and in the phone nav screen.
  import { BlessPaletteToggle, BlessThemeToggle } from "blessing-ui";
  import MotionToggle from "./MotionToggle.svelte";

  let { lang = "en" }: { lang?: string } = $props();
</script>

<BlessThemeToggle mode="group" class="nav-mood" />
<BlessPaletteToggle class="nav-palette" showDefault />
<MotionToggle {lang} />
