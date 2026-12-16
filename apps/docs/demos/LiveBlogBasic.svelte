<script lang="ts">
  import { BlessButton, BlessLiveBlog, type BlessLiveUpdate } from "blessing-ui";

  let updates = $state<BlessLiveUpdate[]>([
    {
      id: "3",
      time: "19:40",
      body: "Budi swaps the dynamic mic for a condenser. The hiss is gone.",
      key: true,
    },
    { id: "2", time: "19:25", body: "First test take. The room echo is clear on the playback." },
    {
      id: "1",
      time: "19:00",
      title: "We are live from the studio",
      body: "Tonight we build a vocal booth from a wardrobe. Ask your questions in the chat.",
      pinned: true,
    },
  ]);
  let n = 4;
  // in a real page, new updates come from the server
  function arrive() {
    updates = [
      {
        id: String(n),
        time: `20:${String(n).padStart(2, "0")}`,
        body: `Update ${n} from the studio.`,
      },
      ...updates,
    ];
    n++;
  }
</script>

<BlessButton size="sm" variant="outline" style="margin-bottom: 12px" onclick={arrive}>
  Simulate a new update
</BlessButton><BlessLiveBlog {updates} live style="max-width: 560px" />
