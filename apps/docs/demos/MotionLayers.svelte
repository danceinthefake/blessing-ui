<script lang="ts">
  import {
    BlessAlert,
    BlessButton,
    BlessInput,
    BlessModal,
    BlessPopover,
    BlessSwitch,
    BlessToggle,
    BlessToggleGroup,
  } from "blessing-ui";
  let calm = $state(false);
  let flair = $state(true);
  let again = $state(0);
  let modal = $state(false);
  let scene = $state<string | undefined>();
  let name = $state("");
  let tried = $state(false);
</script>

<div class="col" data-motion={calm ? "calm" : undefined} data-flair={flair ? "" : undefined}>
  <div class="row">
    <BlessSwitch bind:checked={calm}>Calm motion</BlessSwitch>
    <BlessSwitch bind:checked={flair}>Flair</BlessSwitch>
  </div>
  <BlessAlert title="Base">It rises out of a soft focus and settles.</BlessAlert>
  <div class="row">
    <BlessButton
      size="sm"
      variant="outline"
      onclick={() => {
        again++;
      }}
    >
      Show the alert again
    </BlessButton>
    <BlessPopover title="Base">
      Menus, popovers and banners use the base layer.
      {#snippet trigger()}
        <BlessButton size="sm" variant="outline">Open a popover</BlessButton>{/snippet}
    </BlessPopover>
    <BlessButton
      size="sm"
      onclick={() => {
        modal = true;
      }}
    >
      Open a dialog
    </BlessButton>
  </div>
  <BlessToggleGroup bind:value={scene} label="First scene">
    <BlessToggle value="hill">The hill</BlessToggle>
    <BlessToggle value="club">The club room</BlessToggle>
    <BlessToggle value="night">The night before</BlessToggle>
  </BlessToggleGroup>
  <div class="row" style="align-items: flex-start">
    <BlessInput
      bind:value={name}
      aria-label="Circle name"
      placeholder="blessing software"
      error={tried && !name.trim() ? "Enter a circle name" : ""}
    />
    <BlessButton
      size="sm"
      onclick={() => {
        tried = true;
      }}
    >
      Save
    </BlessButton>
  </div>
  <BlessModal bind:open={modal} title="Voice" size="sm">
    Dialogs, toasts, tours and coachmarks talk, so they wipe up like a game text box.
    {#snippet footer()}
      <BlessButton
        onclick={() => {
          modal = false;
        }}
      >
        Close
      </BlessButton>{/snippet}
  </BlessModal>
</div>
