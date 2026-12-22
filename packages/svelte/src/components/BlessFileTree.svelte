<script module lang="ts">
  import type { BlessExpressionOptions } from "../runes/useExpression.svelte";
  import type { BlessTreeNode } from "@blessing-ui/core/helpers/tree";

  export type { BlessTreeNode };

  const ICONS: [RegExp, string][] = [
    [/\.(png|jpe?g|gif|webp|avif|svg)$/i, "🖼"],
    [/\.(mp3|wav|flac|ogg|m4a|aac)$/i, "🎵"],
    [/\.(mp4|mov|webm|mkv)$/i, "🎬"],
    [/\.(md|txt|pdf|docx?)$/i, "📝"],
    [/\.(json|ya?ml|toml|ini|env)$|^\./i, "⚙"],
    [/\.(zip|tar|gz|7z|rar)$/i, "📦"],
  ];

  /** the icon of a file by its name */
  export const fileIcon = (name: string): string => ICONS.find(([r]) => r.test(name))?.[1] ?? "📄";

  /** A tree from a flat list of paths: folders first, then files, each by name. The id of a node is its path. */
  export function filesToTree(paths: string[], open: (path: string) => boolean): BlessTreeNode[] {
    type Dir = Map<string, Dir | null>;
    const root: Dir = new Map();
    for (const p of paths) {
      const parts = p.split("/").filter(Boolean);
      let dir = root;
      parts.forEach((part, i) => {
        const folder = i < parts.length - 1 || p.endsWith("/");
        if (folder) {
          let next = dir.get(part);
          if (!next) dir.set(part, (next = new Map()));
          dir = next;
        } else if (!dir.has(part)) dir.set(part, null);
      });
    }
    const walk = (dir: Dir, at: string): BlessTreeNode[] =>
      [...dir]
        .sort(([a, x], [b, y]) => Number(!x) - Number(!y) || a.localeCompare(b))
        .map(([name, sub]) => {
          const path = at ? `${at}/${name}` : name;
          return sub
            ? { id: path, label: name, icon: "📁", open: open(path), children: walk(sub, path) }
            : { id: path, label: name, icon: fileIcon(name) };
        });
    return walk(root, "");
  }

  export interface BlessFileTreeProps extends BlessExpressionOptions {
    paths: string[];
    expanded?: boolean;
    label?: string;
    selected?: string | undefined;
    onselect?: (path: string, folder: boolean) => void;
    class?: string;
    [key: string]: unknown;
  }
</script>

<script lang="ts">
  import BlessTree from "./BlessTree.svelte";

  let {
    expression,
    expressionMotion,
    paths,
    expanded = false,
    label = "Files",
    selected = $bindable<string | undefined>(undefined),
    onselect,
    class: className = "",
    ...rest
  }: BlessFileTreeProps = $props();

  const nodes = $derived(filesToTree(paths, (p) => expanded || !!selected?.startsWith(`${p}/`)));

  function onSelect(n: BlessTreeNode, p: string) {
    const next = n.id ?? p;
    selected = next;
    onselect?.(next, !!n.children);
  }
</script>

<BlessTree
  class={["bless-filetree", className].filter(Boolean).join(" ")}
  {nodes}
  {label}
  {selected}
  onselect={onSelect}
  {...rest}
  {expression}
  {expressionMotion}
/>
