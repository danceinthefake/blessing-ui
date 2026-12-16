<script lang="ts">
  import { onDestroy } from "svelte";

  import { BlessButton, BlessCropper, BlessSelect, type BlessCropRect } from "blessing-ui";

  let rect = $state<BlessCropRect | null>(null);
  let aspect = $state("free");
  let cropper = $state<ReturnType<typeof BlessCropper>>();
  let result = $state("");

  async function crop() {
    const blob = await cropper?.toBlob({ maxWidth: 480 });
    if (!blob) return;
    URL.revokeObjectURL(result);
    result = URL.createObjectURL(blob);
  }
  onDestroy(() => URL.revokeObjectURL(result));
</script>

<div class="col" style="max-width: 520px">
  <BlessSelect
    bind:value={aspect}
    aria-label="Crop shape"
    options={[
      { value: "free", label: "Free" },
      { value: "1", label: "Square 1 : 1" },
      { value: "1.7778", label: "Wide 16 : 9" },
    ]}
  />
  <BlessCropper
    bind:this={cropper}
    bind:value={rect}
    src="/hero-light.png"
    aspect={aspect === "free" ? undefined : Number(aspect)}
  />
  <BlessButton onclick={crop}>Crop</BlessButton>
  {#if result}
    <img src={result} alt="Cropped result" style="max-width: 100%" />
  {/if}
  {#if rect}
    <small>{rect.width} × {rect.height} px from {rect.x}, {rect.y}</small>
  {/if}
</div>
