import { onMount } from "svelte";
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

  // a new search starts with no filters; a new filter or sort starts at page 1
  $effect(() => {
    void (query);
    void (() => (selected = {}))(query);
  });
  $effect(() => {
    void (query);
    void (selected);
    void (sort);
    void (() => (page = 1))([query, selected, sort]);
  });
  let last = 0;
  $effect(() => {
    void (query);
    void (selected);
    void (sort);
    void (page);
    void (async () => {
      if (!query) return;
      const ticket = ++last;
      loading = true;
      const r = await api.search({
        q: query,
        selected: selected,
        sort: sort,
        page: page,
        pageSize,
      });
      // a slow answer to an old search must not replace a newer one
      if (ticket !== last) return;
      result = r;
      loading = false;
    })([query, selected, sort, page]);
  });

  function run(q = draft) {
    draft = q;
    query = q.trim();
  }

  return {
    get draft() { return draft; }, set draft(v) { draft = v; },
    get query() { return query; }, set query(v) { query = v; },
    get selected() { return selected; }, set selected(v) { selected = v; },
    get sort() { return sort; }, set sort(v) { sort = v; },
    get page() { return page; }, set page(v) { page = v; },
    pageSize,
    get result() { return result; }, set result(v) { result = v; },
    get loading() { return loading; }, set loading(v) { loading = v; },
    get popular() { return popular; }, set popular(v) { popular = v; },
    run,
  };
}
