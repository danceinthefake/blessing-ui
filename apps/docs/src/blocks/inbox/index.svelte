<script lang="ts">
import { onMount, tick } from "svelte";

import {
  BlessAvatar,
  BlessBadge,
  BlessButton,
  BlessEmailComposer,
  BlessEmailView,
  BlessEmpty,
  BlessIndicator,
  BlessItem,
  BlessModal,
  BlessToolbar,
  useToast,
  type BlessEmailDraft,
} from "blessing-ui";
import { replyDraft, type Mail } from "./domain";
import { me, mockMailApi } from "./api";

let mails = $state<Mail[]>([]);
let openId = $state<number | null>(null);
const open = $derived(mails.find((m) => m.id === openId) ?? null);
let loaded = $state(false);
onMount(async () => {
  mails = await mockMailApi.list();
  loaded = true;
});
// On a phone the pane replaces the list: send focus to the message, and back to its row after.
let mail = $state<{ $el: HTMLElement }>();
let list = $state<HTMLElement>();
function read(m: Mail) {
  m.unread = false;
  openId = m.id;
  tick().then(() => {
    const h = mail?.querySelector<HTMLElement>("h2");
    h?.setAttribute("tabindex", "-1");
    h?.focus();
  });
}
const toastApi = useToast();
// archive and delete act at once and offer Undo; focus goes to the row that took its place
function drop(verb: "Archived" | "Deleted") {
  const i = mails.findIndex((m) => m.id === openId);
  if (i < 0) return;
  const before = [...mails];
  mails.splice(i, 1);
  openId = null;
  toastApi.toast({
    title: `${verb} 1 message`,
    action: { label: "Undo", onClick: () => (mails = before) },
  });
  tick().then(() => {
    const rows = list?.querySelectorAll<HTMLElement>("li > *") ?? [];
    rows[Math.min(i, rows.length - 1)]?.focus();
  });
}
let writing = $state(false);
let draft = $state<BlessEmailDraft>({ to: [], cc: [], subject: "", body: "" });
function reply(all: boolean) {
  draft = replyDraft(open!, me.email, all);
  writing = true;
}
async function onSend(d: BlessEmailDraft) {
  await mockMailApi.send(d);
  writing = false;
  toastApi.toast({ title: `Sent to ${d.to.join(", ")}`, color: "success" });
}
function back() {
  const i = mails.findIndex((m) => m.id === openId);
  openId = null;
  tick().then(() => list?.querySelectorAll<HTMLElement>("li > *")[i]?.focus());
}
</script>



<style>
/* focus lands on the subject so the message is read; it is not a control */
.inbox__pane .bless-email__subject:focus {
  outline: none;
}
.inbox {
  display: grid;
  grid-template-columns: minmax(240px, 1fr) 2fr;
  min-height: 100%;
}
.inbox__list {
  margin: 0;
  padding: 0;
  list-style: none;
  overflow: auto;
  border-inline-end: var(--bless-border-width) solid var(--bless-color-border);
}
.inbox__from {
  font-weight: var(--bless-font-weight-normal);
}
.inbox__from--unread {
  font-weight: var(--bless-font-weight-bold);
}
.inbox__time {
  float: right;
  color: var(--bless-color-text-muted);
  font-size: var(--bless-text-2xs);
}
.inbox__pane {
  padding: var(--bless-space-4) var(--bless-space-6);
}
.inbox__back {
  display: none;
}
@media (max-width: 800px) {
  .inbox {
    grid-template-columns: 1fr;
  }
  .inbox--open .inbox__list,
  .inbox:not(.inbox--open) .inbox__pane {
    display: none;
  }
  .inbox__list {
    border-inline-end: 0;
  }
  .inbox__back {
    display: inline-flex;
  }
}
</style>
