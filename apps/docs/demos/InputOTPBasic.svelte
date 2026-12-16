<script lang="ts">
  import { BlessInputOTP, useToast } from "blessing-ui";
  let otp = $state("");
  let bad = $state(false);
  const toastApi = useToast();
  function check(code: string) {
    bad = code !== "123456";
    toastApi.toast(
      bad ? { title: "Wrong code", color: "danger" } : { title: "Verified", color: "success" },
    );
  }
</script>

<div class="col" style="max-width: none">
  <BlessInputOTP bind:value={otp} separators={[3]} invalid={bad} onfinish={check} />
  <small>code: {otp || "—"} · try 123456 · paste works</small>
  <BlessInputOTP length={4} numeric={false} masked label="Recovery code" />
  <BlessInputOTP length={4} value="42" disabled />
</div>
