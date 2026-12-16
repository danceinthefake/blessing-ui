// Server side of a Svelte island: render the component to HTML inside a neutral wrapper.
import type { Component } from "svelte";
import { render } from "svelte/server";
import { defineComponent, h } from "vue";

export function island(component: Component<Record<string, unknown>>, id = "") {
  return defineComponent({
    name: "SvelteIsland",
    inheritAttrs: false,
    setup(_, { attrs }) {
      return () => {
        const { body } = render(component, { props: { ...attrs } });
        const props: Record<string, string | number | boolean> = {};
        for (const [key, value] of Object.entries(attrs)) {
          if (typeof value === "string" || typeof value === "number" || typeof value === "boolean")
            props[key] = value;
        }
        return h("div", {
          class: "svelte-island",
          "data-island": id,
          "data-props": JSON.stringify(props),
          innerHTML: body,
        });
      };
    },
  });
}
