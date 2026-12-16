import { onMount, untrack } from "svelte";
import type { PodcastApi } from "./api";
import { parseChapters, parseVtt, resumeAt, type Episode } from "./domain";

/** the episodes, the one in the player, and how far you listened to each */
export function usePodcast(api: PodcastApi) {
  let episodes = $state<Episode[]>([]);
  let currentId = $state("");
  let src = $state("");
  let time = $state(0);
  let playing = $state(false);
  const current = $derived(episodes.find((e) => e.id === currentId));
  const cues = $derived(current ? parseVtt(current.transcript) : []);
  const chapters = $derived(current ? parseChapters(current.chapters) : []);

  // keep the place every 15 seconds, and at each pause or change of episode
  let saved = -1;
  const save = () => {
    const e = current;
    if (!e || Math.round(e.heard) === saved) return;
    saved = Math.round(e.heard);
    api.saveProgress(e.id, saved);
  };
  let watching = false;
  $effect(() => {
    const t = time;
    if (!watching) return void (watching = true);
    untrack(() => {
      const e = current;
      if (!e) return;
      e.heard = Math.min(e.seconds, t);
      if (Math.abs(e.heard - saved) >= 15) save();
    });
  });

  /** puts an episode in the player at the place where you stopped */
  async function open(id: string, play = false) {
    save();
    const url = await api.source(id);
    const e = episodes.find((x) => x.id === id)!;
    currentId = id;
    saved = Math.round(e.heard);
    src = url;
    time = resumeAt(e);
    if (play) playing = true;
  }

  onMount(async () => {
    episodes = await api.episodes();
    // the newest episode that you did not finish
    const next = episodes.find((e) => resumeAt(e) > 0 || e.heard === 0);
    if (next) await open(next.id);
  });

  return {
    get episodes() {
      return episodes;
    },
    set episodes(v) {
      episodes = v;
    },
    get current() {
      return current;
    },
    get src() {
      return src;
    },
    set src(v) {
      src = v;
    },
    get time() {
      return time;
    },
    set time(v) {
      time = v;
    },
    get playing() {
      return playing;
    },
    set playing(v) {
      playing = v;
    },
    get cues() {
      return cues;
    },
    get chapters() {
      return chapters;
    },
    open,
    save,
  };
}
