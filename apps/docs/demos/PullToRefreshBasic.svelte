<script lang="ts">
  import {
    BlessButton,
    BlessListItem,
    BlessList,
    BlessMockup,
    BlessPullToRefresh,
    BlessText,
  } from "blessing-ui";
  let items = $state(Array.from({ length: 6 }, (_, i) => `第${i + 1}話`));
  let n = 6;
  function refresh(done: () => void) {
    setTimeout(() => {
      items.unshift(`第${++n}話 (new)`);
      done();
    }, 900);
  }
</script>

<div class="row" style="align-items: flex-start">
  <BlessMockup type="phone" style="width: 260px">
    <BlessPullToRefresh style="height: 100%; overflow-y: auto" onrefresh={refresh}>
      <BlessList>
        {#each items as t (t)}
          <BlessListItem>{t}</BlessListItem>
        {/each}
      </BlessList>
    </BlessPullToRefresh>
  </BlessMockup>
  <div class="col" style="max-width: 260px">
    <!-- pulling is touch-only: the same reload, for everyone else -->
    <BlessButton size="sm" variant="outline" onclick={() => refresh(() => {})}>Refresh</BlessButton>
    <BlessText size="sm" muted>
      Or drag down from the top of the list; past 64px the arrow flips — release to refresh.
    </BlessText>
  </div>
</div>
