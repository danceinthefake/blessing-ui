import { onMount } from "svelte";
import type { ArticleApi } from "./api";
import { minutes, prepare, type Article } from "./domain";

/** an article with its parts, notes, table of contents, and reading time */
export function useArticle(api: ArticleApi, slug: string) {
  let article = $state<Article>();
  onMount(async () => (article = await api.article(slug)));
  const ready = $derived(article ? prepare(article.blocks) : undefined);
  const readMinutes = $derived(article ? minutes(article.blocks) : 0);
  return {
    get article() {
      return article;
    },
    set article(v) {
      article = v;
    },
    get ready() {
      return ready;
    },
    get readMinutes() {
      return readMinutes;
    },
  };
}
