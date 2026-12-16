<script lang="ts">
  import { onDestroy } from "svelte";

  import { BlessButton, BlessChapterList } from "blessing-ui";

  // a stand-in for an audio element: a clock that runs ten times faster than real time
  let time = $state(400);
  let playing = $state(false);
  let timer: ReturnType<typeof setInterval> | undefined;
  function play() {
    playing = !playing;
    clearInterval(timer);
    if (playing) timer = setInterval(() => (time = (time + 2.5) % 2820), 250);
  }
  onDestroy(() => clearInterval(timer));

  const chapters = [
    { start: 0, title: "Welcome and news" },
    { start: 185, title: "Guest: Budi and his bedroom studio" },
    { start: 720, title: "Why the room matters more than the gear" },
    { start: 1390, title: "A first microphone under $100" },
    { start: 2050, title: "Editing and loudness" },
    { start: 2580, title: "Listener questions" },
  ];
</script>

<div style="max-width: 560px">
  <BlessButton size="sm" style="margin-bottom: 12px" onclick={play}>
    {playing ? "Pause" : "Play"}
  </BlessButton>
  <BlessChapterList {chapters} {time} duration={2820} onseek={(s) => (time = s)} />
</div>
