<script module lang="ts">
  import type { BlessExpressionOptions } from "../runes/useExpression.svelte";
  export type BlessAccessRole = "view" | "comment" | "edit";

  export interface BlessSharePerson {
    id: string;
    name: string;
    email?: string;
    /** "owner" cannot change and cannot be removed */
    role: BlessAccessRole | "owner";
  }

  export interface BlessShareAccessProps extends BlessExpressionOptions {
    /** the link to the file, for the copy button */
    link?: string;
    labels?: Partial<
      Record<BlessAccessRole | "owner", string> & {
        email: string;
        newRole: string;
        invite: string;
        people: string;
        remove: string;
        roleFor: (name: string) => string;
        removeFor: (name: string) => string;
        general: string;
        restricted: string;
        anyone: string;
        restrictedHint: string;
        anyoneHint: (role: string) => string;
        copy: string;
        copyFailed: string;
        copied: string;
      }
    >;
    people?: BlessSharePerson[];
    /** who can open the link: only the people on the list, or anyone with the link at this role */
    linkAccess?: "restricted" | BlessAccessRole;
    class?: string;
    oninvite?: (email: string, role: BlessAccessRole) => void;
    [key: string]: unknown;
  }
</script>

<script lang="ts">
  import { useExpressionFrame } from "../runes/useExpression.svelte";
  import "@blessing-ui/core/styles/component-expressions.css";
  import { useCopy } from "../internal/copy.svelte";
  import { useLabelPack } from "../runes/useLabels.svelte";
  import BlessAvatar from "./BlessAvatar.svelte";
  import "@blessing-ui/core/styles/components/BlessShareAccess.css";

  const ROLES: BlessAccessRole[] = ["view", "comment", "edit"];

  let {
    expression,
    expressionMotion,
    link,
    labels,
    people = $bindable<BlessSharePerson[]>([]),
    linkAccess = $bindable<"restricted" | BlessAccessRole>("restricted"),
    class: className = "",
    oninvite,
    ...rest
  }: BlessShareAccessProps = $props();

  const expressionFrame = useExpressionFrame("panel", () => ({ expression, expressionMotion }));

  const pack = useLabelPack("BlessShareAccess");
  const text = $derived({
    view: "Can view",
    comment: "Can comment",
    edit: "Can edit",
    owner: "Owner",
    email: "Add people by email",
    newRole: "Access for the new people",
    invite: "Invite",
    people: "People with access",
    remove: "Remove",
    roleFor: (n: string) => `Access for ${n}`,
    removeFor: (n: string) => `Remove ${n}`,
    general: "General access",
    restricted: "Only people on the list",
    anyone: "Anyone with the link",
    restrictedHint: "Only the people above can open it.",
    anyoneHint: (r: string) => `Anyone with the link: ${r.toLowerCase()}.`,
    copy: "Copy link",
    copyFailed: "Copy failed. Try again.",
    copied: "Link copied",
    ...(pack() as object),
    ...labels,
  });

  let email = $state("");
  let role = $state<BlessAccessRole>("view");
  const clipboard = useCopy(() => link);
  const said = $derived(clipboard.copied ? text.copied : "");

  const general = $derived(linkAccess === "restricted" ? "restricted" : "anyone");

  function invite(e: Event) {
    const f = e.target as HTMLFormElement;
    if (!f.reportValidity()) return;
    oninvite?.(email.trim(), role);
    email = "";
  }

  function setRole(id: string, r: BlessAccessRole) {
    people = people.map((p) => (p.id === id ? { ...p, role: r } : p));
  }

  function remove(id: string) {
    people = people.filter((p) => p.id !== id);
  }

  function setGeneral(v: string) {
    linkAccess = v === "restricted" ? "restricted" : "view";
  }

  function copy() {
    if (link) void clipboard.write(link);
  }
</script>

<div class={["bless-access", className].filter(Boolean).join(" ")} {...rest} {...expressionFrame()}>
  <form class="bless-access__invite" onsubmit={(e) => (e.preventDefault(), invite(e))}>
    <input
      bind:value={email}
      type="email"
      required
      aria-label={text.email}
      placeholder={text.email}
      autocomplete="email"
    />
    <select bind:value={role} aria-label={text.newRole}>
      {#each ROLES as r (r)}
        <option value={r}>{text[r]}</option>
      {/each}
    </select>
    <button type="submit" class="is-main">{text.invite}</button>
  </form>
  <section class="bless-access__part" aria-label={text.people}>
    <div class="bless-access__title" aria-hidden="true">{text.people}</div>
    <ul class="bless-stagger bless-access__list" role="list">
      {#each people as p (p.id)}
        <li>
          <div class="bless-access__person">
            <BlessAvatar name={p.name} size="sm" />
            <span class="bless-access__who">
              <strong>{p.name}</strong>
              {#if p.email}
                <span class="bless-access__email">{p.email}</span>
              {/if}
            </span>
            {#if p.role === "owner"}
              <span class="bless-access__owner">{text.owner}</span>
            {:else}
              <select
                value={p.role}
                aria-label={text.roleFor(p.name)}
                onchange={(e) =>
                  setRole(p.id, (e.currentTarget as HTMLSelectElement).value as BlessAccessRole)}
              >
                {#each ROLES as r (r)}
                  <option value={r}>{text[r]}</option>
                {/each}
              </select>
              <button
                type="button"
                aria-label={text.removeFor(p.name)}
                onclick={() => remove(p.id)}
              >
                ✕
              </button>
            {/if}
          </div>
        </li>
      {/each}
    </ul>
  </section>
  <section class="bless-access__part" aria-label={text.general}>
    <div class="bless-access__title" aria-hidden="true">{text.general}</div>
    <div class="bless-access__general">
      <select
        value={general}
        aria-label={text.general}
        onchange={(e) => setGeneral((e.currentTarget as HTMLSelectElement).value)}
      >
        <option value="restricted">{text.restricted}</option>
        <option value="anyone">{text.anyone}</option>
      </select>
      {#if linkAccess !== "restricted"}
        <select bind:value={linkAccess} aria-label={text.anyone}>
          {#each ROLES as r (r)}
            <option value={r}>{text[r]}</option>
          {/each}
        </select>
      {/if}
    </div>
    <div class="bless-access__hint">
      {linkAccess === "restricted" ? text.restrictedHint : text.anyoneHint(text[linkAccess])}
    </div>
  </section>
  {#if link}
    <div class="bless-access__foot">
      <button type="button" onclick={copy}>{text.copy}</button>
      <span role="status" class="bless-access__said">{said}</span>
    </div>
    {#if clipboard.failed}
      <span role="alert">{text.copyFailed}</span>
    {/if}
  {/if}
</div>
