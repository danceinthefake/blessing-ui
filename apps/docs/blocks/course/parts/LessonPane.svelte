<script lang="ts">
  import { onMount } from "svelte";
  let {
    lesson,
    next,
    focus,
    notes = $bindable<BlessVideoNote[] | undefined>(),
    onpass,
    onopen,
  }: {
    lesson: Lesson;
    next?: Lesson;
    focus?: boolean;
    notes?: BlessVideoNote[];
    onpass?: () => void;
    onopen?: (id: string) => void;
  } = $props();

  import {
    BlessAlert,
    BlessButton,
    BlessLessonVideo,
    BlessQuiz,
    BlessText,
    type BlessVideoNote,
  } from "blessing-ui";
  import type { Lesson } from "../domain";

  /** focus: move focus to the title, when a person opened this lesson */

  let result = $state<"pass" | "fail">();
  function scored(right: number, total: number) {
    result = right === total ? "pass" : "fail";
    if (result === "pass") onpass?.();
  }
  // the parent renders a new pane for each lesson; focus goes to its title
  let heading = $state<{ focus(): void }>();
  onMount(() => {
    if (focus) heading?.focus();
  });
</script>

<main class="pane">
  <BlessText bind:this={heading} as="h3" size="lg" weight="bold" tabindex="-1" class="pane__title">
    {lesson.title}
  </BlessText>
  <BlessLessonVideo
    bind:notes
    src="https://interactive-examples.mdn.mozilla.net/media/cc0-videos/flower.mp4"
    title={lesson.title}
  />
  <section class="pane__check" aria-labelledby="course-check">
    <BlessText id="course-check" as="h4" size="sm" weight="bold">Check what you learned</BlessText>
    <BlessQuiz questions={lesson.quiz} onfinish={scored} />
    {#if result === "pass"}
      <BlessAlert color="success" dismissible={false} title="Lesson done">
        {#if next}
          The next lesson is open.
          <BlessButton
            size="sm"
            variant="outline"
            onclick={() => {
              onopen?.(next.id);
            }}
          >
            {next.title}
          </BlessButton>
        {:else}
          You finished the course.
        {/if}
      </BlessAlert>
    {:else if result === "fail"}
      <BlessAlert color="warning" dismissible={false} title="Not yet">
        Watch the lesson again, then try the quiz once more.
      </BlessAlert>
    {/if}
  </section>
</main>

<style>
  .pane,
  .pane__check {
    display: grid;
    gap: var(--bless-space-3);
    min-width: 0;
  }
  :global(.pane__title),
  .pane__check :global(h4) {
    margin: 0;
  }
  :global(.pane__title:focus) {
    outline: none;
  }
  .pane__check {
    margin-top: var(--bless-space-3);
  }
</style>
