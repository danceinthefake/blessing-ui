<script lang="ts">
  import { provideExpression, type BlessExpressionOptions } from "blessing-ui";
  import { tick } from "svelte";

  import {
    BlessAlert,
    BlessButton,
    BlessCheckbox,
    BlessField,
    BlessForm,
    BlessInput,
    BlessLink,
    BlessPasswordInput,
    BlessSeparator,
    BlessText,
  } from "blessing-ui";
  import { useSignIn } from "./useSignIn.svelte";

  let { expression, expressionMotion }: BlessExpressionOptions = $props();
  provideExpression(() => ({ expression, expressionMotion }));

  const signIn = useSignIn();
  // the form (and its focused button) gives way to the confirmation: take focus there, so it's read
  let doneAlert = $state<{ focus(): void }>();
  let watching = false;
  $effect(() => {
    const d = signIn.done;
    if (!watching) return void (watching = true);
    if (d) tick().then(() => doneAlert?.focus());
  });
</script>

<div class="signin">
  <BlessText as="h1" size="lg" weight="light">Sign in</BlessText>
  <BlessText as="p" size="sm" muted class="signin__lead">
    Use your Blessing Software account.
  </BlessText>
  {#if signIn.done}
    <BlessAlert
      bind:this={doneAlert}
      color="success"
      title="Signed in"
      dismissible={false}
      tabindex="-1"
    >
      Redirecting…
    </BlessAlert>
  {:else}
    <BlessForm onsubmit={signIn.submit}>
      {#if signIn.error}
        <BlessAlert color="danger" live="alert" dismissible={false} class="signin__error">
          {signIn.error}
        </BlessAlert>
      {/if}
      <BlessField label="Email" required>
        <BlessInput
          bind:value={signIn.email}
          type="email"
          required
          autocomplete="username"
          placeholder="megumi@example.com"
        />
      </BlessField>
      <BlessField label="Password" required>
        <BlessPasswordInput bind:value={signIn.password} required autocomplete="current-password" />
      </BlessField>
      <div class="signin__row">
        <BlessCheckbox bind:checked={signIn.remember}>Remember me</BlessCheckbox>
        <BlessLink href="#">Forgot password?</BlessLink>
      </div>
      <BlessButton type="submit" loading={signIn.busy} block>Sign in</BlessButton>
      <BlessSeparator label="or" class="signin__sep" />
      <BlessButton variant="outline" block>Continue with GitHub</BlessButton>
      <BlessText as="p" size="xs" muted class="signin__foot">
        No account? <BlessLink href="#">Create one</BlessLink>
      </BlessText>
    </BlessForm>
  {/if}
</div>

<style>
  .signin {
    max-width: 380px;
    margin: var(--bless-space-8) auto;
    padding: var(--bless-space-8) var(--bless-space-6);
    border-radius: var(--bless-radius);
    background: var(--bless-color-surface);
    box-shadow: var(--bless-shadow-sm);
  }
  .signin :global(h1) {
    font-family: var(--bless-font-serif);
    font-weight: 400;
    letter-spacing: -0.015em;
  }
  :global(.signin__lead) {
    margin-bottom: var(--bless-space-6);
  }
  :global(.signin__error) {
    margin-bottom: var(--bless-space-4);
  }
  .signin :global(.bless-field) {
    margin-bottom: var(--bless-space-4);
  }
  .signin__row {
    display: flex;
    align-items: center;
    justify-content: space-between;
    margin-bottom: var(--bless-space-6);
    font-size: var(--bless-text-sm);
  }
  :global(.signin__sep) {
    margin: var(--bless-space-6) 0;
  }
  :global(.signin__foot) {
    margin-top: var(--bless-space-6);
    text-align: center;
  }
</style>
