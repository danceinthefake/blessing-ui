import { onMount } from "svelte";
import type { DevelopersApi } from "./api";
import {
  checkKeyName,
  checkUrl,
  shortKey,
  type ApiKey,
  type AuditEntry,
  type Delivery,
  type Webhook,
} from "./domain";

/** API keys, the webhook and its deliveries, and a log of each change. `now` gives the time */
export function useDevelopers(api: DevelopersApi, who: string, now: () => string) {
  let keys = $state<ApiKey[]>([]);
  let webhook = $state<Webhook>({ url: "", events: [] });
  let deliveries = $state<Delivery[]>([]);
  let log = $state<AuditEntry[]>([]);
  let loaded = $state(false);
  onMount(async () => {
    const d = await api.load();
    keys = d.keys;
    webhook = d.webhook;
    deliveries = d.deliveries;
    log = d.log;
    loaded = true;
  });
  const note = (e: Omit<AuditEntry, "id" | "who" | "when">) =>
    log.unshift({ id: `a${Date.now()}`, who, when: now(), ...e });

  /** resolves to the problem, or to the new key */
  async function createKey(name: string, scopes: string[]) {
    const problem = checkKeyName(name, keys) || (scopes.length ? "" : "Pick at least one scope.");
    if (problem) return problem;
    const key = await api.createKey(name.trim(), scopes);
    keys.push(key);
    note({ action: "created", target: `the key ${key.name}` });
    return key;
  }
  async function rollKey(id: string) {
    const key = keys.find((k) => k.id === id)!;
    const old = key.value;
    key.value = await api.rollKey(id);
    note({
      action: "updated",
      target: `the key ${key.name}`,
      changes: [{ field: "secret", from: shortKey(old), to: shortKey(key.value) }],
    });
  }
  async function revokeKey(id: string) {
    await api.revokeKey(id);
    const key = keys.find((k) => k.id === id)!;
    keys = keys.filter((k) => k.id !== id);
    note({ action: "deleted", target: `the key ${key.name}` });
  }

  /** resolves to the problem, or "" when saved */
  async function saveWebhook(next: Webhook) {
    const problem =
      checkUrl(next.url) || (next.events.length ? "" : "Pick at least one event to send.");
    if (problem) return problem;
    const before = webhook;
    await api.saveWebhook(next);
    webhook = { ...next, url: next.url.trim() };
    const changes = [
      ...(before.url !== webhook.url
        ? [{ field: "address", from: before.url, to: webhook.url }]
        : []),
      ...(before.events.join() !== next.events.join()
        ? [{ field: "events", from: before.events.join(", "), to: next.events.join(", ") }]
        : []),
    ];
    if (changes.length) note({ action: "updated", target: "the webhook", changes });
    return "";
  }

  let retrying = $state<string[]>([]);
  async function sendTest() {
    deliveries.unshift(await api.sendTest(webhook.events[0]));
  }
  async function redeliver(id: string | number) {
    const key = String(id);
    retrying.push(key);
    const d = await api.redeliver(key);
    deliveries = deliveries.map((x) => (x.id === key ? d : x));
    retrying = retrying.filter((x) => x !== key);
  }

  return {
    get loaded() {
      return loaded;
    },
    set loaded(v) {
      loaded = v;
    },
    get keys() {
      return keys;
    },
    set keys(v) {
      keys = v;
    },
    get webhook() {
      return webhook;
    },
    set webhook(v) {
      webhook = v;
    },
    get deliveries() {
      return deliveries;
    },
    set deliveries(v) {
      deliveries = v;
    },
    get log() {
      return log;
    },
    set log(v) {
      log = v;
    },
    createKey,
    rollKey,
    revokeKey,
    saveWebhook,
    get retrying() {
      return retrying;
    },
    set retrying(v) {
      retrying = v;
    },
    sendTest,
    redeliver,
  };
}
