<script lang="ts">
  import { provideExpression, type BlessExpressionOptions } from "blessing-ui";
  import { untrack } from "svelte";
  import {
    BlessAlert,
    BlessAlertDialog,
    BlessApiKeyField,
    BlessAuditLog,
    BlessButton,
    BlessCheckbox,
    BlessCodeTabs,
    BlessEmpty,
    BlessField,
    BlessFieldset,
    BlessInput,
    BlessModal,
    BlessTabs,
    BlessText,
    BlessWebhookLog,
    useToast,
  } from "blessing-ui";
  import { mockDevelopersApi } from "./api";
  import { EVENTS, SCOPES } from "./domain";
  import { useDevelopers } from "./useDevelopers.svelte";

  let { expression, expressionMotion }: BlessExpressionOptions = $props();
  provideExpression(() => ({ expression, expressionMotion }));

  const developers = useDevelopers(mockDevelopersApi, "You", () => new Date().toISOString());
  const toastApi = useToast();

  const tabs = [
    { value: "keys", label: "API keys" },
    { value: "hooks", label: "Webhooks" },
    { value: "log", label: "Log" },
  ];
  let tab = $state("keys");

  const day = (iso: string) =>
    new Intl.DateTimeFormat("en-US", { dateStyle: "medium", timeZone: "UTC" }).format(
      new Date(`${iso}T00:00:00Z`),
    );
  const scopeNames = (scopes: string[]) => {
    const names = scopes.map((s) => SCOPES.find((x) => x.value === s)!.label.toLowerCase());
    return `Can ${new Intl.ListFormat("en-US").format(names)}`;
  };
  const logShown = $derived(
    developers.log.map((e) => ({
      ...e,
      when: new Intl.DateTimeFormat("en-US", { dateStyle: "medium", timeStyle: "short" }).format(
        new Date(e.when),
      ),
    })),
  );

  let busy = $state(false);
  async function run<T>(job: () => Promise<T>) {
    busy = true;
    try {
      return await job();
    } finally {
      busy = false;
    }
  }

  // keys
  let making = $state(false);
  let keyName = $state("");
  let keyScopes = $state<string[]>([]);
  let keyProblem = $state("");
  let fresh = $state("");
  function startKey() {
    keyName = "";
    keyScopes = ["orders:read"];
    keyProblem = "";
    making = true;
  }
  async function onCreate() {
    const r = await run(() => developers.createKey(keyName, keyScopes));
    if (typeof r === "string") return (keyProblem = r);
    making = false;
    fresh = r.name;
  }
  async function onRoll(id: string) {
    await developers.rollKey(id);
    fresh = developers.keys.find((k) => k.id === id)!.name;
    toastApi.toast({ title: "The old key stopped working", color: "success" });
  }
  let revoking = $state("");
  async function onRevoke() {
    const name = developers.keys.find((k) => k.id === revoking)?.name;
    await run(() => developers.revokeKey(revoking));
    revoking = "";
    if (fresh === name) fresh = "";
    toastApi.toast({ title: `${name} is revoked`, color: "success" });
  }
  // the samples read the key from the environment, so it never sits in code
  const samples = [
    {
      name: "curl",
      lang: "sh",
      code: `curl https://api.tokosenja.example/v1/orders \\\n  -H "Authorization: Bearer $SHOP_API_KEY"`,
    },
    {
      name: "JavaScript",
      lang: "js",
      code: `const res = await fetch("https://api.tokosenja.example/v1/orders", {\n  headers: { Authorization: \`Bearer \${process.env.SHOP_API_KEY}\` },\n});\nconst orders = await res.json();`,
    },
  ];

  // webhook
  let hook = $state({ url: "", events: [] as string[] });
  $effect(() => {
    const w = developers.webhook;
    untrack(() => Object.assign(hook, { url: w.url, events: [...w.events] }));
  });
  let hookProblem = $state("");
  async function onSaveHook() {
    hookProblem = await run(() =>
      developers.saveWebhook({ url: hook.url, events: [...hook.events] }),
    );
    if (!hookProblem) toastApi.toast({ title: "The webhook is saved", color: "success" });
  }
</script>

<div class="dev">
  <BlessText as="h1" size="lg" weight="light">Developers</BlessText>
  {#if !developers.loaded}
    <BlessText as="p" muted>Loading…</BlessText>
  {:else}
    <BlessTabs bind:value={tab} {tabs} label="Developer settings">
      {#snippet children({ tab: t })}
        {#if t.value === "keys"}
          <div class="dev__panel">
            {#if fresh}
              <BlessAlert color="success" title="Copy the key now">
                This is the only time we show all of {fresh}. Keep it in a safe place, for example a
                secret store.
              </BlessAlert>
            {/if}
            <ul role="list" class="dev__keys">
              {#each developers.keys as k (k.id)}
                <li class="dev__key">
                  <BlessApiKeyField
                    value={k.value}
                    name={k.name}
                    created={day(k.created)}
                    lastUsed={k.lastUsed ? day(k.lastUsed) : undefined}
                    onregenerate={() => {
                      onRoll(k.id);
                    }}
                  />
                  <div class="dev__key-foot">
                    <BlessText as="p" size="sm" muted>{scopeNames(k.scopes)}</BlessText>
                    <BlessButton
                      size="sm"
                      variant="ghost"
                      color="danger"
                      onclick={() => {
                        revoking = k.id;
                      }}
                    >
                      Revoke
                    </BlessButton>
                  </div>
                </li>
              {/each}
            </ul>
            {#if !developers.keys.length}
              <BlessEmpty title="No API keys">
                Make a key for each app that calls the API.
              </BlessEmpty>
            {/if}
            <div><BlessButton onclick={startKey}>New key</BlessButton></div>
            <section class="dev__panel" aria-labelledby="dev-try">
              <BlessText id="dev-try" as="h2" size="md" weight="bold">Try it</BlessText>
              <BlessCodeTabs tabs={samples} label="Language" />
            </section>
          </div>
        {:else if t.value === "hooks"}
          <div class="dev__panel">
            <form
              class="dev__form"
              onsubmit={(e) => {
                e.preventDefault();
                onSaveHook();
              }}
            >
              <BlessField label="Address" error={hookProblem}>
                <BlessInput bind:value={hook.url} type="url" placeholder="https://" />
              </BlessField>
              <BlessFieldset legend="Events">
                <div class="dev__checks">
                  {#each EVENTS as e (e.value)}
                    <BlessCheckbox bind:checked={hook.events} value={e.value} description={e.value}>
                      {e.label}
                    </BlessCheckbox>
                  {/each}
                </div>
              </BlessFieldset>
              <div class="dev__actions">
                <BlessButton type="submit" loading={busy}>Save</BlessButton>
                <BlessButton
                  variant="outline"
                  disabled={!developers.webhook.events.length}
                  onclick={developers.sendTest}
                >
                  Send a test event
                </BlessButton>
              </div>
            </form>
            <BlessWebhookLog
              deliveries={developers.deliveries}
              retrying={developers.retrying}
              onretry={developers.redeliver}
            />
          </div>
        {:else}
          <BlessAuditLog entries={logShown} />
        {/if}
      {/snippet}
    </BlessTabs>
  {/if}
  <BlessModal bind:open={making} title="New API key" size="sm">
    <form
      class="dev__form"
      onsubmit={(e) => {
        e.preventDefault();
        onCreate();
      }}
    >
      <BlessField label="Name" error={keyProblem}>
        <BlessInput bind:value={keyName} placeholder="For example: Accounting app" />
      </BlessField>
      <BlessFieldset legend="Scopes">
        <div class="dev__checks">
          {#each SCOPES as s (s.value)}
            <BlessCheckbox bind:checked={keyScopes} value={s.value} description={s.value}>
              {s.label}
            </BlessCheckbox>
          {/each}
        </div>
      </BlessFieldset>
      <div><BlessButton type="submit" loading={busy}>Make the key</BlessButton></div>
    </form>
  </BlessModal>
  <BlessAlertDialog
    open={!!revoking}
    oncancel={() => (revoking = "")}
    title={`Revoke ${developers.keys.find((k) => k.id === revoking)?.name}?`}
    description="Apps that use this key stop working at once. You cannot undo this."
    labels={{ confirm: "Revoke", cancel: "Keep it" }}
    loading={busy}
    onconfirm={onRevoke}
  />
</div>

<style>
  .dev {
    display: grid;
    gap: var(--bless-space-6);
    align-content: start;
    max-width: 48rem;
    padding: var(--bless-space-8) var(--bless-space-6);
  }
  .dev__panel,
  .dev__form {
    display: grid;
    gap: var(--bless-space-4);
    padding-top: var(--bless-space-4);
  }
  .dev__form {
    padding-top: 0;
  }
  .dev__checks {
    display: grid;
    gap: var(--bless-space-3);
  }
  .dev__keys {
    display: grid;
    gap: var(--bless-space-4);
    margin: 0;
    padding: 0;
    list-style: none;
  }
  .dev__key {
    display: grid;
    gap: var(--bless-space-2);
    padding-bottom: var(--bless-space-4);
    border-bottom: var(--bless-border-width) solid var(--bless-color-border);
  }
  .dev__key-foot,
  .dev__actions {
    display: flex;
    flex-wrap: wrap;
    align-items: center;
    justify-content: space-between;
    gap: var(--bless-space-2);
  }
  .dev__actions {
    justify-content: start;
  }
  @media (max-width: 760px) {
    .dev {
      padding-inline: var(--bless-space-4);
    }
  }
</style>
