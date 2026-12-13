/** Copies text with the Clipboard API. Falls back to a hidden textarea where the API is missing. */
export async function copyText(text: string): Promise<void> {
  try {
    await navigator.clipboard.writeText(text);
  } catch {
    const ta = document.createElement("textarea");
    ta.value = text;
    ta.style.position = "fixed";
    ta.style.opacity = "0";
    document.body.append(ta);
    try {
      ta.select();
      document.execCommand("copy");
    } finally {
      ta.remove();
    }
  }
}
