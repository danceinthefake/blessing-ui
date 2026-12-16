<script lang="ts">
  import { BlessMessageFeedback, BlessText, type BlessMessageFeedbackEvent } from "blessing-ui";

  const reply =
    "Try “Home Studio, Real Sound”. It is short, it names the topic, and it is easy to say out loud.";
  let rating = $state<"good" | "bad">();
  let last = $state("nothing yet");
  let tries = $state(1);
  const log = (e: BlessMessageFeedbackEvent) => (last = JSON.stringify(e));
</script>

<div style="max-width: 560px">
  <p style="margin-top: 0">{reply}</p>
  <BlessMessageFeedback
    bind:rating
    copy={reply}
    retry
    reasons={["Not true", "Not helpful", "Too long", "Other"]}
    onfeedback={log}
    onretry={() => {
      tries++;
    }}
  />
  <BlessText as="p" size="sm" style="margin-top: 12px">
    Sent: {last} · Tries: {tries}
  </BlessText>
</div>
