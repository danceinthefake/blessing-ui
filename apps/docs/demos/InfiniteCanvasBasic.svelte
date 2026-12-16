<script lang="ts">
  import { BlessButton, BlessCard, BlessInfiniteCanvas, type CanvasView } from "blessing-ui";

  let view = $state<CanvasView>({ x: 40, y: 40, zoom: 1 });
  let canvas = $state<ReturnType<typeof BlessInfiniteCanvas>>();
  const notes = [
    { x: 0, y: 0, text: "Intro" },
    { x: 260, y: 40, text: "Plot" },
    { x: 120, y: 220, text: "Characters" },
    { x: 560, y: 300, text: "Ending" },
  ];
</script>

<div class="col" style="max-width: none">
  <div class="row">
    <BlessButton
      size="sm"
      onclick={(e) => {
        (() => {
          canvas?.fit({ x: 0, y: 0, width: 760, height: 380 });
        })();
      }}
    >
      Fit all
    </BlessButton>
    <BlessButton
      size="sm"
      variant="outline"
      onclick={() => {
        canvas?.centerOn(660, 340);
      }}
    >
      Go to Ending
    </BlessButton>
    <span>
      {Math.round(view.zoom * 100)}% at {Math.round(view.x)},
      {Math.round(view.y)}
    </span>
  </div>
  <BlessInfiniteCanvas bind:this={canvas} bind:view label="Story board" style="height: 360px">
    {#each notes as n (n.text)}
      <BlessCard style={`position: absolute; left: ${n.x}px; top: ${n.y}px; width: 180px`}>
        {n.text}
      </BlessCard>
    {/each}
  </BlessInfiniteCanvas>
</div>
