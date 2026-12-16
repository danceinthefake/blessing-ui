<script lang="ts">
  import { BlessFileBrowser, type BlessFileItem } from "blessing-ui";

  // a small tree: each folder id lists its items
  const tree: Record<string, BlessFileItem[]> = {
    root: [
      { id: "ep", name: "Episodes", folder: true, modified: "2026-11-15" },
      { id: "art", name: "Cover art", folder: true, modified: "2026-10-02" },
      { id: "plan", name: "Season plan.pdf", size: 412_000, modified: "2026-11-10" },
      { id: "guests", name: "Guests.xlsx", size: 38_400, modified: "2026-11-12" },
    ],
    ep: [
      { id: "e41", name: "Episode 41.wav", size: 612_000_000, modified: "2026-11-01" },
      { id: "e42", name: "Episode 42.wav", size: 655_000_000, modified: "2026-11-15" },
      { id: "notes", name: "Show notes.md", size: 6_100, modified: "2026-11-15" },
    ],
    art: [{ id: "c1", name: "Season 3.png", size: 2_300_000, modified: "2026-10-02" }],
  };
  const names: Record<string, string> = { root: "My files", ep: "Episodes", art: "Cover art" };
  let trail = $state(["root"]);
  const path = $derived(trail.map((id) => ({ id, label: names[id]! })));
  let view = $state<"grid" | "list">("grid");
  let opened = $state("");
  function open(f: BlessFileItem) {
    if (f.folder) trail.push(f.id);
    else opened = f.name;
  }
  const go = (id: string) => (trail = trail.slice(0, trail.indexOf(id) + 1));
</script>

<BlessFileBrowser
  bind:view
  items={tree[trail.at(-1)!]!}
  {path}
  onopen={open}
  onnavigate={go}
/>{#if opened}
  <div style="margin-top: 12px">Opened {opened}</div>
{/if}
