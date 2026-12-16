// Server side of a Svelte island: render the component to HTML inside a neutral wrapper.
import type { Component } from "svelte";
import { render } from "svelte/server";
import { defineComponent, h } from "vue";

export function island(component: Component<Record<string, unknown>>) {
  return defineComponent({
    name: "SvelteIsland",
    inheritAttrs: false,
    setup(_, { attrs }) {
      return () => {
        const { body } = render(component, { props: { ...attrs } });
        return h("div", { class: "svelte-island", innerHTML: body });
      };
    },
  });
}
