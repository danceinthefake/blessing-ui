import { lexer } from "marked";
import { render } from "svelte/server";
import { it, expect } from "vitest";
import BlessMarkdownPreview from "./BlessMarkdownPreview.svelte";

it.each(["editorial", "studio", "story"] as const)("renders %s on the server", (variant) => {
  const { body } = render(BlessMarkdownPreview, {
    props: { lexer, variant, source: "# Start\n\n## Next\n\n> [!NOTE]\n> Read this" },
  });
  expect(body).toContain('role="note"');
  expect(body).toContain("Read this");
});
