<script lang="ts">
  import { BlessButton, BlessNewsletterSignup } from "blessing-ui";

  let email = $state("");
  let status = $state<"idle" | "loading" | "done">("idle");
  let error = $state<string>();
  // a stand-in for your server: an address at example.com is already on the list
  function subscribe(address: string) {
    status = "loading";
    error = undefined;
    setTimeout(() => {
      if (address.endsWith("@example.com")) {
        status = "idle";
        error = "This address is already on the list.";
      } else status = "done";
    }, 700);
  }
</script>

<div style="display: grid; gap: 12px">
  <BlessNewsletterSignup bind:email {status} {error} privacyHref="#" onsubscribe={subscribe} />
  {#if status === "done"}
    <BlessButton
      size="sm"
      variant="outline"
      style="justify-self: start"
      onclick={() => {
        status = "idle";
      }}
    >
      Start again
    </BlessButton>
  {/if}
</div>
