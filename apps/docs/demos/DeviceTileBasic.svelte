<script lang="ts">
  import { BlessDeviceTile } from "blessing-ui";

  let lamp = $state(true);
  let sign = $state(false);
  let ac = $state(true);
</script>

<div style="display: grid; grid-template-columns: repeat(auto-fill, minmax(160px, 1fr)); gap: 12px">
  <BlessDeviceTile
    bind:on={lamp}
    name="Desk lamp"
    room="Studio"
    icon="💡"
    reading="Brightness 80%"
  />
  <BlessDeviceTile bind:on={sign} name="On air sign" room="Studio" icon="🔴" />
  <BlessDeviceTile bind:on={ac} name="Air conditioner" room="Studio" icon="❄️" reading="22 °C" />
  <BlessDeviceTile name="Door" room="Hall" icon="🚪" reading="Closed" sensor />
  <BlessDeviceTile name="Dehumidifier" room="Storage" icon="💧" offline />
</div>
