/**
 * True while an input method (IME) uses the key, for example Enter that confirms a Japanese word.
 * Safari sends that key after the composition ends, and only keyCode 229 shows it there.
 */
export const isComposing = (e: KeyboardEvent): boolean => e.isComposing || e.keyCode === 229;
