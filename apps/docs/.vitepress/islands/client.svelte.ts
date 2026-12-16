// Browser side of a Svelte island. The server HTML stays until the island mounts, so the first
// paint is the same. Then Svelte mounts a fresh copy in its place. Svelte hydration keeps server
// attributes that differ from the client state (for example, the pressed mood after the saved mood
// loads), so a fresh mount is the only way to get the correct state. Like a Vue mount without
// `appear`, the first render plays no intro transitions. The props follow the Vue attributes.
import type { Component } from "svelte";
import { mount, unmount } from "svelte";
import { defineComponent, h, onBeforeUnmount, onMounted, onUpdated, ref } from "vue";

export function island(component: Component<Record<string, unknown>>, _id = "") {
  return defineComponent({
    name: "SvelteIsland",
    inheritAttrs: false,
    setup(_, { attrs }) {
      const root = ref<HTMLElement>();
      const props = $state<Record<string, unknown>>({ ...attrs });
      let instance: Record<string, unknown> | undefined;
      onMounted(() => {
        const target = root.value!;
        target.textContent = "";
        instance = mount(component, { target, props, intro: false });
        target.dataset.mounted = "";
      });
      onUpdated(() => {
        for (const key of Object.keys(props)) {
          if (!(key in attrs)) delete props[key];
        }
        Object.assign(props, attrs);
      });
      onBeforeUnmount(() => {
        if (instance) void unmount(instance);
        instance = undefined;
      });
      return () => h("div", { ref: root, class: "svelte-island" });
    },
  });
}
