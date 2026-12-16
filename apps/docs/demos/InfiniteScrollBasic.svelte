<script lang="ts">
  import { BlessInfiniteScroll, BlessList, BlessListItem, BlessMockup } from "blessing-ui";
  let items = $state(Array.from({ length: 12 }, (_, i) => i + 1));
  let box = $state<HTMLElement>();
  function load(done: (finished?: boolean) => void) {
    setTimeout(() => {
      const n = items.length;
      items.push(...Array.from({ length: 10 }, (_, i) => n + i + 1));
      done(items.length >= 52);
    }, 700);
  }
</script>

<BlessMockup type="phone" style="width: 260px">
  <!-- a scroll box takes focus, so the keyboard can scroll it --><!-- svelte-ignore a11y_no_noninteractive_tabindex (keyboard users need to focus this region) -->
  <div
    bind:this={box}
    tabindex="0"
    role="region"
    aria-label="Episodes"
    style="height: 100%; overflow-y: auto"
  >
    <BlessInfiniteScroll root={box} doneText="that's all 52" onload={load}>
      <BlessList>
        {#each items as i (i)}
          <BlessListItem>第{i}話</BlessListItem>
        {/each}
      </BlessList>
    </BlessInfiniteScroll>
  </div>
</BlessMockup>
