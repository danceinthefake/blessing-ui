// The docs shell stays in Vue, so it keeps the Vue form of useAnimateOnScroll from 0.14:
// `visible` turns true when `el` enters the viewport, once. Under reduced motion it is true at once.
import { onBeforeUnmount, onMounted, ref, type Ref } from "vue";

export function useInView(el: Ref<HTMLElement | undefined>, threshold = 0.15) {
  const visible = ref(false);
  let io: IntersectionObserver | undefined;
  onMounted(() => {
    const reduced =
      typeof matchMedia === "function" && matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduced || !el.value || typeof IntersectionObserver === "undefined")
      return void (visible.value = true);
    io = new IntersectionObserver(
      ([e]) => {
        if (e?.isIntersecting) {
          visible.value = true;
          io?.disconnect();
        }
      },
      { threshold },
    );
    io.observe(el.value);
  });
  onBeforeUnmount(() => io?.disconnect());
  return { visible };
}
