<script lang="ts">
  import { BlessTerminal, type BlessTerminalLine } from "blessing-ui";

  // a pretend shell: try help, ls, echo hello, deploy, or clear
  let lines = $state<BlessTerminalLine[]>([
    { text: "Welcome to the studio server. Type help to see the commands." },
  ]);
  const files = "episodes/  cover-art/  season-plan.pdf  guests.xlsx";
  function run(cmd: string) {
    lines.push({ kind: "in", text: cmd });
    const [name, ...rest] = cmd.split(/\s+/);
    if (name === "clear") lines = [];
    else if (name === "help") lines.push({ text: "help  ls  echo <text>  deploy  clear" });
    else if (name === "ls") lines.push({ text: files });
    else if (name === "echo") lines.push({ text: rest.join(" ") });
    else if (name === "deploy")
      lines.push(
        { text: "Building site… 214 pages in 6.1 s" },
        { kind: "err", text: "Upload failed: the token for the store is out of date." },
      );
    else lines.push({ kind: "err", text: `${name}: command not found` });
  }
</script>

<BlessTerminal {lines} title="studio@server: ~" onrun={run} />
