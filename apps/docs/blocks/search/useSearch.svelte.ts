import { onMount, untrack } from "svelte";
import type { SearchApi } from "./api";
import type { Page, Query } from "./domain";

/** the search box, the filters, sort and page, and the page of hits they give */
export function useSearch(api: SearchApi, pageSize = 5) {
  let draft = $state("");
  let query = $state("");
  let selected = $state<Record<string, string[]>>({});
  let sort = $state<Query["sort"]>("relevance");
  let page = $state(1);
  let result = $state<Page>({ results: [], total: 0, facets: [] });
  let loading = $state(false);
  let popular = $state<string[]>([]);
  onMount(async () => (popular = await api.popular()));

  // Reset filters before the request for a new phrase can start.
  function changeQuery(next: string) {
    if (query === next) return;
    query = next;
    selected = {};
    page = 1;
  }

  let last = 0;
  $effect(() => {
    const q = { q: query, selected: $state.snapshot(selected), sort, page, pageSize };
    untrack(() => search(q));
  });
  async function search(q: Query) {
    const ticket = ++last;
    if (!q.q) {
      loading = false;
      return;
    }
    loading = true;
    const r = await api.search(q);
    // a slow answer to an old search must not replace a newer one
    if (ticket !== last) return;
    result = r;
    loading = false;
  }

  function run(q = draft) {
    draft = q;
    changeQuery(q.trim());
  }

  return {
    get draft() {
      return draft;
    },
    set draft(v) {
      draft = v;
    },
    get query() {
      return query;
    },
    set query(v) {
      changeQuery(v);
    },
    get selected() {
      return selected;
    },
    set selected(v) {
      selected = v;
      page = 1;
    },
    get sort() {
      return sort;
    },
    set sort(v) {
      sort = v;
      page = 1;
    },
    get page() {
      return page;
    },
    set page(v) {
      page = v;
    },
    pageSize,
    get result() {
      return result;
    },
    set result(v) {
      result = v;
    },
    get loading() {
      return loading;
    },
    set loading(v) {
      loading = v;
    },
    get popular() {
      return popular;
    },
    set popular(v) {
      popular = v;
    },
    run,
  };
}
