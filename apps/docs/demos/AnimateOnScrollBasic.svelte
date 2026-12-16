<script lang="ts">
  import { BlessCard, BlessText, useAnimateOnScroll } from "blessing-ui";
  let el = $state<HTMLElement>();
  const animateOnScroll = useAnimateOnScroll(() => el, { threshold: 0.4 });
</script>

<div bind:this={el} class="aos" data-visible={animateOnScroll.visible}>
  <BlessCard label="Reveal">
    <BlessText as="p">Fades in once when 40% of it is in view.</BlessText>
  </BlessCard>
</div>

<style>
  /* an appearance fades; a 4px rise only says which way it came from.
   Hidden only when scripts run — without them the content simply shows. */
  @media (scripting: enabled) {
    .aos {
      opacity: 0;
      translate: 0 4px;
      transition:
        opacity var(--bless-duration-slower) var(--bless-ease-out),
        translate var(--bless-duration-slower) var(--bless-ease-out);
    }
    .aos[data-visible="true"] {
      opacity: 1;
      translate: 0 0;
    }
  }
</style>
