import { onBeforeUnmount, onMounted, ref, type Ref } from "vue";
export * from "@blessing-ui/core/helpers/chart";

/** The width of an element, measured after mount, so the server and the first client render agree. */
export function useWidth(box: Ref<HTMLElement | undefined>, initial = 640): Ref<number> {
  const width = ref(initial);
  let ro: ResizeObserver | undefined;
  onMounted(() => {
    const read = () => (width.value = box.value?.clientWidth || width.value);
    read();
    if (typeof ResizeObserver === "function" && box.value) {
      ro = new ResizeObserver(read);
      ro.observe(box.value);
    }
  });
  onBeforeUnmount(() => ro?.disconnect());
  return width;
}
