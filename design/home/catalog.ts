import { groups } from "../../apps/docs/.vitepress/components";

export type Section = "explore" | "components" | "blocks";
export type Item = {
  title: string;
  group: string;
  summary: string;
  type: "components" | "blocks";
  slug: string;
  names: string[];
  parts: string[];
  preview?: string;
  nightPreview?: string;
};
type Block = Pick<Item, "title" | "group" | "summary"> & { components: string[] };

export const stories = [
  {
    slug: "article",
    label: "Publish a story",
    title: "Give readers a way back.",
    text: "A reader pauses halfway through a chapter. Show how far they got and help them return to the right section.",
    parts: ["ArticleHeader", "ReadingProgress", "Toc", "Footnotes", "PullQuote"],
  },
  {
    slug: "timesheet",
    label: "Approve hours",
    title: "Where did the extra hour go?",
    text: "A teammate submits a longer shift. Compare the hours and show who still needs to approve them.",
    parts: ["TimeTracker", "BarChart", "ApprovalFlow", "Payslip", "Button"],
  },
  {
    slug: "booking",
    label: "Book a visit",
    title: "Someone took the last slot.",
    text: "Keep the visitor’s details while they choose another time. Confirm which appointment they secured.",
    parts: ["Calendar", "SlotPicker", "Form", "Alert", "AppointmentCard"],
  },
  {
    slug: "states",
    label: "Recover a list",
    title: "Did my projects disappear?",
    text: "A request timed out. Help the team tell a failed load from an empty list, then offer a retry.",
    parts: ["Skeleton", "Empty", "Alert", "Button", "Toggle"],
  },
];

const components: Item[] = groups.flatMap((group) =>
  group.items.map((entry) => ({
    type: "components" as const,
    slug: entry.slug,
    title: entry.name.slice(5),
    group: group.title,
    summary: entry.text,
    names: [entry.name, ...(entry.also ?? [])],
    parts: [],
  })),
);
// The export exists before its documentation page.
if (!components.some((item) => item.names.includes("BlessExcerpt"))) {
  components.push({
    type: "components",
    slug: "",
    title: "Excerpt",
    names: ["BlessExcerpt"],
    group: "Media",
    summary: "Show a short passage with an option to open the full text.",
    parts: [],
  });
}
const modules = import.meta.glob<Block>("../../apps/docs/blocks/*/meta.ts", {
  eager: true,
  import: "default",
});
const blocks: Item[] = Object.entries(modules).map(([path, meta]) => {
  const slug = path.split("/").at(-2)!;
  return {
    type: "blocks",
    slug,
    title: meta.title,
    group: meta.group,
    summary: meta.summary,
    parts: meta.components ?? [],
    names: [],
    nightPreview: new URL(`../../apps/docs/public/preview-${slug}-dark.png`, import.meta.url).href,
    preview: new URL(`../../apps/docs/public/preview-${slug}.png`, import.meta.url).href,
  };
});
export const items = [...components, ...blocks].sort((a, b) => a.title.localeCompare(b.title));
export const count = new Set(components.flatMap((item) => item.names)).size;

export function storyItems(story: (typeof stories)[number]) {
  return [
    blocks.find((entry) => entry.slug === story.slug)!,
    ...story.parts.map((name) => components.find((entry) => entry.title === name)!),
  ];
}

export function related(entry: Item) {
  return entry.type === "components"
    ? blocks.filter((block) => block.parts.some((part) => entry.names.includes(part)))
    : components.filter((item) => item.names.some((name) => entry.parts.includes(name)));
}

export function search(section: Section, group: string, input: string) {
  const words = normalize(input).split(" ").filter(Boolean);
  const query = words.join("");
  return items
    .filter(
      (item) =>
        (section === "explore" || section === item.type) && (!group || group === item.group),
    )
    .map((item) => {
      if (!query) return { item, rank: 0 };
      const task =
        item.type === "blocks"
          ? stories.find((story) => story.slug === item.slug)?.label
          : undefined;
      const names = [
        ...(task ? [task] : []),
        item.title,
        item.slug,
        ...item.names,
        ...item.names.map((name) => name.slice(5)),
      ].map((value) => normalize(value).replaceAll(" ", ""));
      const haystack = normalize([...names, item.group, item.summary, ...item.parts].join(" "));
      // A component can have its own page and also appear on a shared page.
      if (
        item.names[0]?.toLowerCase() === query ||
        normalize(item.title).replaceAll(" ", "") === query
      )
        return { item, rank: -1 };
      const rank = names.includes(query)
        ? 0
        : names.some((name) => name.startsWith(query))
          ? 1
          : words.every((word) => haystack.includes(word))
            ? 2
            : 3;
      return { item, rank };
    })
    .filter((hit) => hit.rank < 3)
    .sort((a, b) => a.rank - b.rank)
    .map((hit) => hit.item);
}

function normalize(value: string) {
  return value
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, " ")
    .trim();
}
