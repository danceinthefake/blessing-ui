import { onMount } from "svelte";
import type { BlessNewPost, BlessTrend } from "blessing-ui";
import { toPost, type Author, type Person, type Post } from "./domain";
import type { CommunityApi } from "./api";

/** the feed, the side lists, and the actions; the api is the only way out */
export function useCommunity(api: CommunityApi, me: Author) {
  let posts = $state<Post[]>([]);
  let trends = $state<BlessTrend[]>([]);
  let people = $state<Person[]>([]);
  let draft = $state("");
  onMount(async () => {
    [posts, trends, people] = await Promise.all([api.feed(), api.trends(), api.people()]);
  });
  async function publish(p: BlessNewPost) {
    const post = toPost(p, me, Math.max(0, ...posts.map((x) => x.id)) + 1);
    posts.unshift(post);
    draft = "";
    await api.publish(post);
  }
  // the server counts the vote; the mock adds it here so the bars move
  async function vote(post: Post, option: string) {
    const o = post.poll?.options.find((x) => x.value === option);
    if (o) o.votes++;
    await api.vote(post.id, option);
  }
  return {
    get posts() {
      return posts;
    },
    set posts(v) {
      posts = v;
    },
    get trends() {
      return trends;
    },
    set trends(v) {
      trends = v;
    },
    get people() {
      return people;
    },
    set people(v) {
      people = v;
    },
    get draft() {
      return draft;
    },
    set draft(v) {
      draft = v;
    },
    publish,
    vote,
  };
}
