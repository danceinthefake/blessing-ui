import { onMount } from "svelte";
import { now, type ChatMessage } from "./domain";
import type { ChatApi } from "./api";

/** the thread, the draft, and sending; the api is the only way out */
export function useChat(api: ChatApi) {
  let messages = $state<ChatMessage[]>([]);
  let draft = $state("");
  let typing = $state(false);
  onMount(async () => (messages = await api.history()));
  const nextId = () => Math.max(0, ...messages.map((m) => m.id)) + 1;
  async function send() {
    const text = draft.trim();
    if (!text) return;
    messages.push({ id: nextId(), from: "me", text, time: now() });
    draft = "";
    typing = true;
    const answer = await api.send(text);
    typing = false;
    messages.push({ id: nextId(), from: "them", text: answer, time: now() });
  }
  return {
    get messages() {
      return messages;
    },
    set messages(v) {
      messages = v;
    },
    get draft() {
      return draft;
    },
    set draft(v) {
      draft = v;
    },
    get typing() {
      return typing;
    },
    set typing(v) {
      typing = v;
    },
    send,
  };
}
