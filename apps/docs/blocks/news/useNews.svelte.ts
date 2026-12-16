import { onMount } from "svelte";
import { byNewest, type NewsItem } from "./domain";
import { mockNewsApi, type NewsApi } from "./api";

export function useNews(api: NewsApi = mockNewsApi) {
  let items = $state<NewsItem[]>([]);
  let loading = $state(true);
  let filter = $state<NewsItem["category"] | "all">("all");
  const visible = $derived(
    items.filter((n) => filter === "all" || n.category === filter).sort(byNewest),
  );
  onMount(async () => {
    items = await api.list();
    loading = false;
  });
  return {
    get items() {
      return items;
    },
    set items(v) {
      items = v;
    },
    get visible() {
      return visible;
    },
    get loading() {
      return loading;
    },
    set loading(v) {
      loading = v;
    },
    get filter() {
      return filter;
    },
    set filter(v) {
      filter = v;
    },
  };
}
