import { onMount } from "svelte";
import type { FilesApi } from "./api";
import { ROOT, childrenOf, nameProblem, pathTo, subtree, usedBytes, type Node } from "./domain";

/** a folder tree: open, search, upload, rename, delete */
export function useFiles(api: FilesApi) {
  let nodes = $state<Node[]>([]);
  onMount(async () => (nodes = await api.list()));

  let folder = $state(ROOT);
  let query = $state("");
  const items = $derived.by(() => {
    const q = query.trim().toLowerCase();
    return childrenOf(nodes, folder).filter((n) => !q || n.name.toLowerCase().includes(q));
  });
  const path = $derived(pathTo(nodes, folder));
  const used = $derived(usedBytes(nodes));

  let selected = $state<Node>();
  function open(id: string) {
    const n = nodes.find((x) => x.id === id);
    if (n && !n.folder) return void (selected = n);
    folder = n?.id ?? ROOT;
    query = "";
    selected = undefined;
  }

  async function upload(file: File, progress: (n: number) => void) {
    nodes.push(await api.upload(folder, file, progress));
  }

  /** resolves to a problem to show, or "" when the name changed */
  async function rename(name: string) {
    const n = selected!;
    const problem = nameProblem(nodes, n.parent, name, n.id);
    if (problem) return problem;
    await api.rename(n.id, name.trim());
    n.name = name.trim();
    return "";
  }
  async function remove() {
    const gone = subtree(nodes, selected!.id);
    await api.remove(gone);
    nodes = nodes.filter((n) => !gone.includes(n.id));
    selected = undefined;
  }

  return {
    get items() {
      return items;
    },
    get path() {
      return path;
    },
    get used() {
      return used;
    },
    get folder() {
      return folder;
    },
    set folder(v) {
      folder = v;
    },
    get query() {
      return query;
    },
    set query(v) {
      query = v;
    },
    get selected() {
      return selected;
    },
    set selected(v) {
      selected = v;
    },
    open,
    upload,
    rename,
    remove,
  };
}
