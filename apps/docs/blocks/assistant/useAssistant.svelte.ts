import { onMount } from "svelte";
import type { BlessModel } from "blessing-ui";
import type { AssistantApi } from "./api";
import { apply, halt, newTurn, titleOf, type Chat } from "./domain";

/** the chats, the open chat, and a reply that streams in and can be stopped. `now` is an ISO time */
export function useAssistant(api: AssistantApi, now: () => string) {
  let models = $state<BlessModel[]>([]);
  let model = $state("steady");
  let chats = $state<Chat[]>([]);
  let openId = $state<string>();
  onMount(async () => {
    [models, chats] = await Promise.all([api.models(), api.chats()]);
  });
  const chat = $derived(chats.find((c) => c.id === openId));
  const turns = $derived(chat?.turns ?? []);

  let controller = $state<AbortController>();
  const busy = $derived(!!controller);

  /** ask in the open chat; with no open chat, start one named after the question */
  async function ask(question: string, replace?: string) {
    if (busy || !question.trim()) return;
    let c = chat;
    if (!c) {
      c = { id: `c${Date.now()}`, title: titleOf(question), time: now(), turns: [] };
      chats = [c, ...chats];
      openId = c.id;
      c = chats[0];
    }
    const id = replace ?? `t${Date.now()}`;
    const at = replace ? c.turns.findIndex((t) => t.id === replace) : c.turns.length;
    c.turns[at] = newTurn(id, question);
    c.time = now();
    const ctl = new AbortController();
    controller = ctl;
    try {
      for await (const e of api.ask(question, model, ctl.signal))
        c.turns[at] = apply(c.turns[at], e);
    } catch (e) {
      c.turns[at] = ctl.signal.aborted
        ? halt(c.turns[at], "stopped")
        : halt(c.turns[at], "failed", "The assistant did not answer. Try again.");
    } finally {
      controller = undefined;
    }
  }
  const stop = () => controller?.abort();
  const retry = (turnId: string) => {
    const t = turns.find((x) => x.id === turnId);
    if (t) ask(t.question, t.id);
  };

  function newChat() {
    stop();
    openId = undefined;
  }
  function open(id: string | number) {
    stop();
    openId = String(id);
  }
  function rename(id: string | number, title: string) {
    const c = chats.find((x) => x.id === id);
    if (c) c.title = title;
  }
  function remove(id: string | number) {
    if (openId === id) newChat();
    chats = chats.filter((c) => c.id !== id);
  }
  const feedback = (turnId: string, rating: "good" | "bad", reason?: string) =>
    api.feedback(turnId, rating, reason);

  return {
    get models() {
      return models;
    },
    set models(v) {
      models = v;
    },
    get model() {
      return model;
    },
    set model(v) {
      model = v;
    },
    get chats() {
      return chats;
    },
    set chats(v) {
      chats = v;
    },
    get openId() {
      return openId;
    },
    set openId(v) {
      openId = v;
    },
    get turns() {
      return turns;
    },
    get busy() {
      return busy;
    },
    ask,
    stop,
    retry,
    newChat,
    open,
    rename,
    remove,
    feedback,
  };
}
