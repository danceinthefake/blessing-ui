/** Reject if neither the Clipboard API nor the legacy selection copy confirms a write. */
export async function copyText(text: string, current = () => true): Promise<void> {
  try {
    await navigator.clipboard.writeText(text);
  } catch (error) {
    if (!current()) throw error;
    // Focus may have moved while the browser was asking for permission.
    const focus = document.activeElement;
    const selection = document.getSelection();
    const range = selection?.rangeCount ? selection.getRangeAt(0).cloneRange() : undefined;
    const ta = document.createElement("textarea");
    ta.value = text;
    ta.readOnly = true;
    ta.style.position = "fixed";
    ta.style.opacity = "0";
    document.body.append(ta);
    try {
      ta.focus({ preventScroll: true });
      ta.select();
      if (!document.execCommand("copy")) throw error;
    } finally {
      const restore = document.activeElement === ta;
      ta.remove();
      if (restore && focus instanceof HTMLElement) focus.focus({ preventScroll: true });
      if (restore && range && selection) {
        selection.removeAllRanges();
        selection.addRange(range);
      }
    }
  }
}
