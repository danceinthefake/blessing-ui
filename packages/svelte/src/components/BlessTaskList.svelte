<script module lang="ts">
  import type { BlessExpressionOptions } from "../runes/useExpression.svelte";
  export interface BlessSubtask {
    id: string;
    title: string;
    done?: boolean;
  }

  export interface BlessTask extends BlessSubtask {
    assignee?: { name: string; avatar?: string };
    due?: string;
    subtasks?: BlessSubtask[];
  }

  export interface BlessTaskListProps extends BlessExpressionOptions {
    tasks?: BlessTask[];
    today?: string;
    locale?: string;
    addable?: boolean;
    labels?: Partial<{
      title: string;
      add: string;
      late: string;
      due: (date: string) => string;
      subtasks: (done: number, total: number) => string;
    }>;
    class?: string;
    [key: string]: unknown;
  }
</script>

<script lang="ts">
  import { useExpressionFrame } from "../runes/useExpression.svelte";
  import "@blessing-ui/core/styles/component-expressions.css";
  import { useLabelPack } from "../runes/useLabels.svelte";
  import BlessAvatar from "./BlessAvatar.svelte";
  import "@blessing-ui/core/styles/components/BlessTaskList.css";

  let {
    expression,
    expressionMotion,
    tasks = $bindable<BlessTask[]>([]),
    today,
    locale = "en",
    addable = true,
    labels,
    class: className = "",
    ...rest
  }: BlessTaskListProps = $props();

  const expressionFrame = useExpressionFrame("panel", () => ({ expression, expressionMotion }));

  const pack = useLabelPack("BlessTaskList");
  const text = $derived({
    title: "Tasks",
    add: "Add a task",
    late: "late",
    due: (d: string) => `due ${d}`,
    subtasks: (d: number, t: number) => `${d} of ${t}`,
    ...(pack() as Partial<Record<string, unknown>>),
    ...labels,
  });

  let local = $state<string | undefined>();
  $effect(() => {
    if (typeof window === "undefined") return;
    const d = new Date();
    local = new Date(Date.UTC(d.getFullYear(), d.getMonth(), d.getDate()))
      .toISOString()
      .slice(0, 10);
  });

  const day = $derived(today ?? local);
  const ordered = $derived([...tasks.filter((t) => !t.done), ...tasks.filter((t) => t.done)]);

  function formatDate(iso: string) {
    return new Intl.DateTimeFormat(locale, {
      month: "short",
      day: "numeric",
      timeZone: "UTC",
    }).format(new Date(`${iso}T00:00:00Z`));
  }

  function isLate(t: BlessTask) {
    return !t.done && !!t.due && !!day && t.due < day;
  }

  function set(id: string, p: Partial<BlessTask>) {
    tasks = tasks.map((t) => (t.id === id ? { ...t, ...p } : t));
  }

  function setSub(t: BlessTask, sid: string, done: boolean) {
    set(t.id, { subtasks: t.subtasks?.map((s) => (s.id === sid ? { ...s, done } : s)) });
  }

  let draft = $state("");
  let seq = 0;

  function add() {
    const title = draft.trim();
    if (!title) return;
    tasks = [...tasks, { id: `t${Date.now().toString(36)}${seq++}`, title, done: false }];
    draft = "";
  }
</script>

<section
  class={["bless-tasks", className].filter(Boolean).join(" ")}
  aria-label={text.title}
  {...rest}
  {...expressionFrame()}
>
  <ul class="bless-stagger bless-tasks__list">
    {#each ordered as t (t.id)}
      <li class={["bless-tasks__task", t.done ? "is-done" : ""].filter(Boolean).join(" ")}>
        <div class="bless-tasks__row">
          <label class="bless-tasks__check">
            <input
              type="checkbox"
              checked={!!t.done}
              onchange={(e) => set(t.id, { done: (e.currentTarget as HTMLInputElement).checked })}
            />
            <span class="bless-tasks__title">{t.title}</span>
          </label>
          {#if t.subtasks?.length}
            <span class="bless-tasks__count">
              {text.subtasks(t.subtasks.filter((s) => s.done).length, t.subtasks.length)}
            </span>
          {/if}
          {#if t.due}
            <span
              class={["bless-tasks__due", isLate(t) ? "is-late" : ""].filter(Boolean).join(" ")}
            >
              {text.due(formatDate(t.due))}{#if isLate(t)}{" · "}{text.late}{/if}
            </span>
          {/if}
          {#if t.assignee}
            <BlessAvatar
              name={t.assignee.name}
              src={t.assignee.avatar}
              alt={t.assignee.name}
              size="xs"
            />
          {/if}
        </div>
        {#if t.subtasks?.length}
          <ul class="bless-tasks__subs">
            {#each t.subtasks as s (s.id)}
              <li class={s.done ? "is-done" : ""}>
                <label class="bless-tasks__check">
                  <input
                    type="checkbox"
                    checked={!!s.done}
                    onchange={(e) => setSub(t, s.id, (e.currentTarget as HTMLInputElement).checked)}
                  />
                  <span class="bless-tasks__title">{s.title}</span>
                </label>
              </li>
            {/each}
          </ul>
        {/if}
      </li>
    {/each}
  </ul>
  {#if addable}
    <form class="bless-tasks__add" onsubmit={(e) => (e.preventDefault(), add())}>
      <input
        bind:value={draft}
        class="bless-tasks__field"
        aria-label={text.add}
        placeholder={`+ ${text.add}`}
      />
    </form>
  {/if}
</section>
