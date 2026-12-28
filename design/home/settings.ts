import { moods, type Mood } from "./moods.ts";
import type { Settings } from "./snippet.ts";
import type { BlessExpression } from "../../packages/svelte/src/runes/useExpression.svelte";

export const palettes = ["Megumi", "Utaha", "Izumi", "Michiru", "Eriri", "Tomoya"];
export const heights = ["7rem", "9rem", "11rem"];
export const expressions: BlessExpression[] = [
  "continuity",
  "composition",
  "dialogue",
  "narration",
];

// The reading example has its own Expression. The application uses ?expression=.
export function readExample(query: URLSearchParams) {
  const mood = query.get("mood");
  return {
    topic: query.get("passage") === "handover" ? 1 : 0,
    open: query.get("open") === "true",
    expression: expressions.find((mode) => mode === query.get("reading")) ?? "continuity",
    mood: mood && Object.hasOwn(moods, mood) ? (mood as Mood) : "light",
    palette: palettes.find((name) => name === query.get("palette")) ?? "Megumi",
    motion: query.get("motion") !== "false",
    reader: query.get("reader") !== "false",
    height: heights.find((size) => size === query.get("height")) ?? "9rem",
  };
}

// Only the active passage travels. Omit defaults so a fresh example has a clean URL.
export function writeExample(query: URLSearchParams, settings: Settings) {
  const { topic, open, expression, mood, palette, motion, reader, height } = settings;
  const choices = {
    passage: topic === 1 && "handover",
    open: open && "true",
    reading: expression !== "continuity" && expression,
    mood: mood !== "light" && mood,
    palette: palette !== "Megumi" && palette,
    motion: !motion && "false",
    reader: !reader && "false",
    height: height !== "9rem" && height,
  };
  for (const [key, value] of Object.entries(choices)) {
    if (value) query.set(key, value);
    else query.delete(key);
  }
}
