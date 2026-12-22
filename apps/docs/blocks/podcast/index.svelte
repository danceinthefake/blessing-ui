<script lang="ts">
  import { provideExpression, type BlessExpressionOptions } from "blessing-ui";
  import {
    BlessAudioPlayer,
    BlessChapterList,
    BlessEpisodeList,
    BlessTabs,
    BlessText,
    BlessTranscript,
    type BlessEpisode,
  } from "blessing-ui";
  import { mockPodcastApi } from "./api";
  import { usePodcast } from "./usePodcast.svelte";

  let { expression, expressionMotion }: BlessExpressionOptions = $props();
  provideExpression(() => ({ expression, expressionMotion }));

  const podcast = usePodcast(mockPodcastApi);

  const tabs = [
    { value: "chapters", label: "Chapters" },
    { value: "transcript", label: "Transcript" },
  ];
  let tab = $state("chapters");
  const list = $derived(
    podcast.episodes.map((e) => ({
      id: e.id,
      number: e.number,
      title: e.title,
      summary: e.summary,
      minutes: Math.round(e.seconds / 60),
      progress: e.heard / e.seconds,
    })),
  );
  function onSeek(s: number) {
    podcast.time = s;
    podcast.playing = true;
  }
</script>

<div class="pod">
  <header class="pod__head">
    <BlessText as="h1" size="lg" weight="light">Senja Shorts</BlessText>
    <BlessText as="p" muted>
      Three minutes on running a small shop, with Sari and Bayu. A new episode each Monday.
    </BlessText>
  </header>
  <div class="pod__body">
    <section class="pod__now" aria-labelledby="pod-now">
      <BlessText id="pod-now" as="h2" size="md" weight="bold">
        {podcast.current ? `${podcast.current.number}. ${podcast.current.title}` : "Loading…"}
      </BlessText>
      {#if podcast.current && podcast.src}
        <BlessAudioPlayer
          bind:time={podcast.time}
          bind:playing={podcast.playing}
          tracks={[{ src: podcast.src, title: podcast.current.title, artist: "Senja Shorts" }]}
          onpause={podcast.save}
        />
      {/if}
      {#if podcast.current}
        <BlessTabs bind:value={tab} {tabs} label="Episode">
          {#snippet children({ tab: t })}
            {#if t.value === "chapters"}
              <BlessChapterList
                chapters={podcast.chapters}
                time={podcast.time}
                duration={podcast.current?.seconds ?? 0}
                onseek={onSeek}
              />
            {:else}
              <BlessTranscript
                cues={podcast.cues}
                time={podcast.time}
                class="pod__transcript"
                onseek={onSeek}
              />
            {/if}
          {/snippet}
        </BlessTabs>
      {/if}
    </section>
    <BlessEpisodeList
      class="pod__list"
      episodes={list}
      current={podcast.playing ? podcast.current?.id : undefined}
      labels={{ watched: "Heard", length: (m) => `${m} min` }}
      onplay={(id) => podcast.open(id, true)}
    />
  </div>
</div>

<style>
  .pod {
    display: grid;
    gap: var(--bless-space-6);
    align-content: start;
    max-width: 64rem;
    padding: var(--bless-space-8) var(--bless-space-6);
  }
  .pod__head,
  .pod__now {
    display: grid;
    gap: var(--bless-space-3);
    align-content: start;
  }
  .pod__body {
    display: grid;
    grid-template-columns: minmax(0, 3fr) minmax(0, 2fr);
    gap: var(--bless-space-8);
    align-items: start;
  }
  :global(.pod__transcript) {
    --bless-transcript-height: 16rem;
  }
  @media (max-width: 760px) {
    .pod {
      padding-inline: var(--bless-space-4);
    }
    .pod__body {
      grid-template-columns: 1fr;
    }
  }
</style>
