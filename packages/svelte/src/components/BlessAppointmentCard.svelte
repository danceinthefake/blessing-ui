<script module lang="ts">
  import type { BlessExpressionOptions } from "../runes/useExpression.svelte";
  export type BlessAppointmentStatus = "confirmed" | "pending" | "cancelled";

  export interface BlessAppointmentCardLabels extends Record<BlessAppointmentStatus, string> {
    video: string;
    join: string;
    reschedule: string;
    cancel: string;
  }

  export interface BlessAppointmentCardProps extends BlessExpressionOptions {
    /** what the visit is for */
    title: string;
    /** YYYY-MM-DD */
    date: string;
    /** the time, as text, for example "09:30–10:00" */
    time: string;
    person: { name: string; role?: string; avatar?: string };
    /** an address; leave it out for a video call */
    place?: string;
    video?: boolean;
    status?: BlessAppointmentStatus;
    locale?: string;
    labels?: Partial<BlessAppointmentCardLabels>;
    class?: string;
    onjoin?: () => void;
    onreschedule?: () => void;
    oncancel?: () => void;
    [key: string]: unknown;
  }
</script>

<script lang="ts">
  import { useExpressionFrame } from "../runes/useExpression.svelte";
  import "@blessing-ui/core/styles/component-expressions.css";
  import { useLabelPack } from "../runes/useLabels.svelte";
  import BlessAvatar from "./BlessAvatar.svelte";
  import BlessButton from "./BlessButton.svelte";
  import "@blessing-ui/core/styles/components/BlessAppointmentCard.css";
  import "@blessing-ui/core/styles/sr.css";

  let {
    expression,
    expressionMotion,
    title,
    date,
    time,
    person,
    place,
    video = false,
    status = "confirmed",
    locale = "en",
    labels,
    class: className = "",
    onjoin,
    onreschedule,
    oncancel,
    ...rest
  }: BlessAppointmentCardProps = $props();

  const expressionFrame = useExpressionFrame("panel", () => ({ expression, expressionMotion }));

  const pack = useLabelPack("BlessAppointmentCard");
  const text = $derived<BlessAppointmentCardLabels>({
    confirmed: "Confirmed",
    pending: "Waiting for confirmation",
    cancelled: "Cancelled",
    video: "Video call",
    join: "Join the call",
    reschedule: "Reschedule",
    cancel: "Cancel",
    ...(pack() as Partial<BlessAppointmentCardLabels>),
    ...labels,
  });

  const at = $derived(new Date(`${date}T00:00:00Z`));
  function fmt(o: Intl.DateTimeFormatOptions) {
    return new Intl.DateTimeFormat(locale, { ...o, timeZone: "UTC" }).format(at);
  }

  const MARK: Record<BlessAppointmentStatus, string> = {
    confirmed: "✓",
    pending: "…",
    cancelled: "✕",
  };
</script>

<article
  class={["bless-appt", `is-${status}`, className].filter(Boolean).join(" ")}
  {...rest}
  {...expressionFrame()}
>
  <div class="bless-appt__date" aria-hidden="true">
    <span class="bless-appt__month">{fmt({ month: "short" })}</span>
    <span class="bless-appt__day">{fmt({ day: "numeric" })}</span>
    <span class="bless-appt__week">{fmt({ weekday: "short" })}</span>
  </div>
  <div class="bless-appt__body">
    <h3 class="bless-appt__title">{title}</h3>
    <p class="bless-appt__when">
      <span class="bless-sr">
        {fmt({ weekday: "long", day: "numeric", month: "long", year: "numeric" })},
      </span>
      {time}
    </p>
    <div class="bless-appt__person">
      <BlessAvatar name={person.name} src={person.avatar} alt="" size="sm" />
      <span>
        <strong>{person.name}</strong>
        {#if person.role}
          <span class="bless-appt__role">{person.role}</span>
        {/if}
      </span>
    </div>
    <p class="bless-appt__place">
      <span aria-hidden="true">{video ? "▶︎" : "⌖"}</span>
      {video ? text.video : place}
    </p>
    <p class="bless-appt__status">
      <span aria-hidden="true">{MARK[status]}</span>
      {text[status]}
    </p>
    {#if status !== "cancelled"}
      <div class="bless-appt__actions">
        {#if video}
          <BlessButton size="sm" onclick={() => onjoin?.()}>{text.join}</BlessButton>
        {/if}
        <BlessButton size="sm" variant="outline" onclick={() => onreschedule?.()}>
          {text.reschedule}
        </BlessButton>
        <BlessButton size="sm" variant="ghost" onclick={() => oncancel?.()}>
          {text.cancel}
        </BlessButton>
      </div>
    {/if}
  </div>
</article>
