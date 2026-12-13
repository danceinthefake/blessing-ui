/** Move `node` into `target` (default `document.body`) on mount, and remove it on destroy. */
export function portal(node: HTMLElement, target: HTMLElement | string = "body") {
  function mount(nextTarget: HTMLElement | string) {
    if (typeof document === "undefined") return;
    const host =
      typeof nextTarget === "string" ? document.querySelector<HTMLElement>(nextTarget) : nextTarget;
    if (host && node.parentElement !== host) host.appendChild(node);
  }
  mount(target);
  return {
    update(nextTarget: HTMLElement | string = "body") {
      mount(nextTarget);
    },
    destroy() {
      node.remove();
    },
  };
}
