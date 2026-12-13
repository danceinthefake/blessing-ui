import { mount } from "svelte";
import { BlessButton } from "blessing-ui";

mount(BlessButton, {
  target: document.getElementById("app")!,
  props: { variant: "solid", color: "accent" },
});
