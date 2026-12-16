<script lang="ts">
  import { BlessInput } from "blessing-ui";
  let name = $state("");
  let mail = $state("bad@");
</script>

<div class="row" style="align-items: flex-start">
  <div class="col">
    <BlessInput
      bind:value={name}
      placeholder="加藤恵"
      aria-label="Name"
      description="as shown on the credits"
    />
  </div>
  <div class="col">
    <BlessInput
      bind:value={mail}
      type="email"
      aria-label="Email"
      error={mail.includes("@") && mail.split("@")[1] ? "" : "Enter a valid address"}
    />
  </div>
</div>
