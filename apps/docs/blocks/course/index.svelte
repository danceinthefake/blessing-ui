<script lang="ts">
  import { provideExpression, type BlessExpressionOptions } from "blessing-ui";
  import { onMount } from "svelte";

  import { BlessLessonPath, BlessText, type BlessVideoNote } from "blessing-ui";
  import { mockCourseApi } from "./api";
  import { canOpen, current, type Lesson } from "./domain";
  import LessonPane from "./parts/LessonPane.svelte";

  let { expression, expressionMotion }: BlessExpressionOptions = $props();
  provideExpression(() => ({ expression, expressionMotion }));

  let lessons = $state<Lesson[]>([]);
  let openId = $state<string>();
  let first = $state(true);
  onMount(async () => {
    lessons = await mockCourseApi.lessons();
    openId = current(lessons)?.id;
  });
  const at = $derived(lessons.findIndex((l) => l.id === openId));
  const lesson = $derived(lessons[at]);
  const next = $derived(lessons[at + 1]);
  // notes are kept per lesson
  let notes = $state<Record<string, BlessVideoNote[]>>({});

  function open(id: string) {
    if (!canOpen(lessons, id)) return;
    first = false;
    openId = id;
  }
  async function pass() {
    const l = lesson;
    if (!l || l.done) return;
    l.done = true;
    await mockCourseApi.complete(l.id);
  }
</script>

<div class="course">
  <aside class="course__path">
    <BlessText as="p" size="xs" muted class="course__kicker">Blessing Software Academy</BlessText>
    <BlessText as="h2" size="md" weight="bold" class="course__name">
      Make your first visual novel
    </BlessText>
    <BlessLessonPath {lessons} onselect={open} />
  </aside>
  {#if lesson}
    {#key lesson.id}
      <LessonPane
        bind:notes={notes[lesson.id]}
        {lesson}
        {next}
        focus={!first}
        onpass={pass}
        onopen={open}
      />
    {/key}
  {/if}
</div>

<style>
  .course {
    display: grid;
    grid-template-columns: minmax(220px, 1fr) minmax(0, 2.4fr);
    gap: var(--bless-space-6);
    padding: var(--bless-space-6);
    align-items: start;
  }
  .course__path {
    display: grid;
    gap: var(--bless-space-3);
    min-width: 0;
  }
  :global(.course__kicker),
  :global(.course__name) {
    margin: 0;
  }
  @media (max-width: 760px) {
    .course {
      grid-template-columns: minmax(0, 1fr);
      padding: var(--bless-space-4);
    }
  }
</style>
