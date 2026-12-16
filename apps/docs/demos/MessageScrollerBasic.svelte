<script lang="ts">
  import {
    BlessBubble,
    BlessButton,
    BlessInput,
    BlessInputGroup,
    BlessMarker,
    BlessMessage,
    BlessMessageScroller,
  } from "blessing-ui";

  type Msg = { id: number; who: "megumi" | "me"; text: string };
  let id = 0;
  const line = (who: Msg["who"], text: string): Msg => ({ id: ++id, who, text });
  let messages = $state<Msg[]>([
    line("megumi", "おはよう。今日の予定は？"),
    line("me", "脚本の続き。第3話まで。"),
    line("me", "夜までには送る。"),
    line("megumi", "了解。急がなくていいよ。"),
  ]);
  let draft = $state("");
  let streaming = $state(false);
  let scroller = $state<ReturnType<typeof BlessMessageScroller>>();

  async function send() {
    if (!draft.trim()) return;
    messages.push(line("me", draft));
    draft = "";
    streaming = true;
    messages.push(line("megumi", ""));
    const m = messages[messages.length - 1];
    for (const ch of "そうなんだ。じゃあ、私は買い出しに行ってくるね。") {
      await new Promise((r) => setTimeout(r, 40));
      m.text += ch;
    }
    streaming = false;
  }
  function loadHistory() {
    scroller?.loadHistory(() => {
      messages.unshift(
        ...Array.from({ length: 8 }, (_, i) =>
          line(i % 2 ? "me" : "megumi", `（過去ログ ${i + 1}）`),
        ),
      );
    });
  }
</script>

<div class="col" style="max-width: 560px">
  <BlessMessageScroller
    bind:this={scroller}
    height="320px"
    style="border: 1px solid var(--bless-color-border)"
    onreachTop={loadHistory}
  >
    <BlessMarker variant="separator">Today</BlessMarker>{#each messages as m, i (m.id)}
      <BlessMessage
        name={m.who === "me" ? "Tomoya" : "Megumi"}
        align={m.who === "me" ? "end" : "start"}
        compact={messages[i - 1]?.who === m.who}
      >
        <BlessBubble
          align={m.who === "me" ? "end" : "start"}
          variant={m.who === "me" ? "outline" : "surface"}
        >
          {m.text}
        </BlessBubble>
      </BlessMessage>
    {/each}
    {#if streaming}
      <BlessMarker shimmer>Megumi is typing…</BlessMarker>
    {/if}
  </BlessMessageScroller>
  <form
    onsubmit={(e) => {
      e.preventDefault();
      void send();
    }}
  >
    <BlessInputGroup>
      <BlessInput
        bind:value={draft}
        placeholder="message"
        aria-label="Message"
      />{#snippet suffix()}
        <BlessButton size="sm" type="submit">Send</BlessButton>{/snippet}
    </BlessInputGroup>
  </form>
  <small>
    Scroll to top → loads 8 older lines without jumping. Scroll up, send → “↓ Latest” appears.
  </small>
</div>
