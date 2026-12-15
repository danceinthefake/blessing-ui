<template>
  <div class="col" style="gap: 2rem">
    <div style="display: grid; justify-items: start; gap: 0.5rem">
      <small>Countdown</small>
      <BlessTimer :duration="90" />
    </div>
    <div style="display: grid; justify-items: start; gap: 0.5rem">
      <small>Stopwatch</small>
      <BlessTimer mode="stopwatch" />
    </div>
    <div style="display: grid; justify-items: start; gap: 0.5rem">
      <small>Interval: 3 rounds of work and rest</small>
      <BlessTimer
        mode="interval"
        :phases="[
          { label: 'Work', seconds: 25 },
          { label: 'Rest', seconds: 5 },
        ]"
        :rounds="3"
      />
    </div>
  </div>
</template>

<script setup lang="ts">
import { BlessTimer } from "blessing-ui";
</script>
