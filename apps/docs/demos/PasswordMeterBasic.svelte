<script lang="ts">
  import { BlessInput, BlessPasswordMeter, type BlessPasswordRule } from "blessing-ui";
  const rules: BlessPasswordRule[] = [
    { label: "8+ characters", test: (v) => v.length >= 8 },
    { label: "Upper and lower case", test: (v) => /[a-z]/.test(v) && /[A-Z]/.test(v) },
    { label: "A number", test: (v) => /\d/.test(v) },
    // any letter or digit in any script is not a symbol; `_` is
    { label: "A symbol", test: (v) => /[^\p{L}\p{N}\s]/u.test(v) },
  ];
  let pw = $state("Megumi1");
</script>

<div class="col">
  <BlessInput
    bind:value={pw}
    type="password"
    placeholder="Enter a password"
    aria-label="Password"
    autocomplete="new-password"
  />
  <BlessPasswordMeter value={pw} {rules} showRules />
</div>
