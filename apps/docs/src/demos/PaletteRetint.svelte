<script lang="ts">
import {
  BlessButton,
  BlessCheckbox,
  BlessProgress,
  BlessSidebarNav,
  BlessSwitch,
  BlessTabs,
  BlessToggle,
} from "blessing-ui";
// colour means chosen: the palette shows on what is selected, on, done, active or pressed — never at rest
let tab = $state("news");
const tabs = [
  { value: "news", label: "News" },
  { value: "event", label: "Event" },
  { value: "goods", label: "Goods" },
];
</script>

<BlessTabs bind:value={tab} tabs={tabs} label="Category" style="max-width: 360px" /><div class="row" style="margin-top: 12px"><BlessToggle pressed={true}>Pinned</BlessToggle><BlessCheckbox value={true}>Subscribed</BlessCheckbox><BlessSwitch value={true}>Notify</BlessSwitch><BlessButton>Press me</BlessButton></div><div style="margin-top: 12px; max-width: 360px"><BlessProgress value={64} show-value label="Progress" /></div><div style="margin-top: 16px; max-width: 220px"><BlessSidebarNav items={[
        { label: 'News', href: '#news', badge: true },
        { label: 'On Air', href: '#onair' },
      ]} active="#news" onselect={(_, e) => e.preventDefault()} /></div>
