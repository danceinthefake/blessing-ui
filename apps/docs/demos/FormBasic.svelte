<script lang="ts">
  import { BlessButton, BlessField, BlessForm, BlessInput } from "blessing-ui";
  let result = $state("");
  function onSubmit(d: FormData) {
    result = JSON.stringify(Object.fromEntries(d));
  }
</script>

<BlessForm style="max-width: 420px" onsubmit={onSubmit}>
  <BlessField label="Handle" required description="3–12 chars">
    <BlessInput name="handle" required minlength="3" maxlength="12" placeholder="megumi" />
  </BlessField>
  <BlessField label="Email" required>
    <BlessInput name="email" type="email" required placeholder="you@example.com" />
  </BlessField>
  <BlessField label="Age" hint="optional">
    <BlessInput name="age" type="number" min="13" max="120" />
  </BlessField>
  <BlessField label="Server says" error="Handle already taken">
    <BlessInput name="x" value="megumi" />
  </BlessField>
  <div class="row">
    <BlessButton type="submit">Create account</BlessButton>
    <BlessButton type="reset" variant="outline">Reset</BlessButton>
  </div>
  {#if result}
    <small>submitted: {result}</small>
  {/if}
</BlessForm>
