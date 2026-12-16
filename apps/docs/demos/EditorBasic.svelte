<script lang="ts">
  import { onMount } from "svelte";
  import { Editor } from "@tiptap/core";
  import StarterKit from "@tiptap/starter-kit";
  import { BlessEditor } from "blessing-ui";

  const content =
    "<h2>第3話 脚本メモ</h2><p>加藤恵は<strong>メインヒロイン</strong>。<em>フラグの立たない</em>出会いから始まる。</p><ul><li>冒頭：坂道</li><li>帽子が飛ぶ</li></ul>";

  let editor = $state<Editor | undefined>();
  let host = $state<HTMLDivElement | undefined>();
  let chars = $state(0);

  onMount(() => {
    if (!host) return;
    const ed = new Editor({
      element: host,
      extensions: [StarterKit],
      editorProps: { attributes: { "aria-label": "Script notes" } },
      content,
      onTransaction: () => {
        chars = ed.getText().length;
      },
    });
    editor = ed;
    chars = ed.getText().length;
    return () => ed.destroy();
  });
</script>

<div style="max-width: 640px">
  <BlessEditor {editor}>
    <div bind:this={host}></div>
    {#snippet footer()}
      {chars} chars{/snippet}
  </BlessEditor>
</div>
