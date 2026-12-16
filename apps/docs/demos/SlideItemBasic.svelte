<script lang="ts">
  import { BlessButton, BlessMockup, BlessSlideItem, BlessText, useToast } from "blessing-ui";
  const toastApi = useToast();
  let rows = $state(["加藤恵", "英梨々", "詩羽", "美智留"]);
  function remove(name: string, reset: () => void) {
    rows = rows.filter((r) => r !== name);
    toastApi.toast(`Removed ${name}`);
    reset();
  }
</script>

<div class="row" style="align-items: flex-start">
  <BlessMockup type="phone" style="width: 260px">
    {#each rows as r (r)}
      <BlessSlideItem
        style="border-bottom: 1px solid var(--bless-color-border)"
        onright={(reset) => remove(r, reset)}
        onleft={(reset) => (toastApi.toast(`Pinned ${r}`), reset())}
      >
        <div style="padding: 14px 16px">{r}</div>
        {#snippet left()}
          <BlessButton style="height: 100%">Pin</BlessButton>{/snippet}
        {#snippet right()}
          <BlessButton color="danger" style="height: 100%">Delete</BlessButton>{/snippet}
      </BlessSlideItem>
    {/each}
  </BlessMockup>
  <BlessText size="sm" muted style="max-width: 260px">
    Swipe a row left to delete, right to pin. Drag with the mouse on desktop. Actions fire on
    release past 80px; <code>sticky</code>
     keeps them open instead.
  </BlessText>
</div>
