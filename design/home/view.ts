// The hash selects a page. Only public display choices belong in the query.
export function choice<T extends string | number>(
  key: string,
  choices: readonly T[],
  fallback: T,
): T {
  const value = new URLSearchParams(location.search).get(key);
  return choices.find((item) => String(item) === value) ?? fallback;
}

let localKeys: string[] = [];

export function updateView(
  values: Record<string, string | number | false | undefined>,
) {
  localKeys = Object.keys(values);
  const url = new URL(location.href);
  for (const [key, value] of Object.entries(values)) {
    if (value === false || value === undefined || value === "")
      url.searchParams.delete(key);
    else url.searchParams.set(key, String(value));
  }
  if (url.href !== location.href || history.state?.view !== url.hash) {
    history.replaceState({ ...history.state, view: url.hash }, "", url);
  }
}

// New hash links inherit the old query. A history traversal restores its own settings.
export function leaveView() {
  if (history.state?.view !== location.hash) {
    const url = new URL(location.href);
    for (const key of localKeys) url.searchParams.delete(key);
    if (url.href !== location.href)
      history.replaceState(history.state, "", url);
  }
  localKeys = [];
}

// Focusing a tall section can leave the start of the example off screen.
export function jumpTo(section: HTMLElement) {
  section.focus({ preventScroll: true });
  section.scrollIntoView({ block: "start" });
}
