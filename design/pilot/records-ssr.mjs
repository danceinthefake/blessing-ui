// Render the documentation's real datasets with the same context as the studio.
import assert from "node:assert/strict";
import { fileURLToPath } from "node:url";
import { expressions } from "./expression.ts";
import { start } from "./serve.mjs";

const demos = new URL("../../apps/docs/demos/", import.meta.url);
// Fixed batch membership so losing a data-bless-view attribute fails the check.
// TreeTable forwards to Table. ListBasic covers both List and ListItem.
const examples = [
  "BarChart",
  "Beeswarm",
  "BoxPlot",
  "BulletChart",
  "BumpChart",
  "Candlestick",
  "Chart",
  "ChordDiagram",
  "ComparisonTable",
  "ControlChart",
  "DataTable",
  "DataView",
  "DonutChart",
  "Dumbbell",
  "Funnel",
  "Gantt",
  "Gauge",
  "Heatmap",
  "HeatmapCalendar",
  "Histogram",
  "LineChart",
  "List",
  "Lollipop",
  "MeterGroup",
  "Pagination",
  "ParallelCoordinates",
  "Pareto",
  "Pyramid",
  "Radar",
  "RangeChart",
  "RoseChart",
  "Sankey",
  "ScatterChart",
  "SlopeChart",
  "Stat",
  "Streamgraph",
  "Sunburst",
  "Table",
  "Timeline",
  "TreeTable",
  "Treemap",
  "WaterfallChart",
];
const server = await start(0, "../../packages/svelte/src/index.ts");
try {
  const { render } = await server.ssrLoadModule("svelte/server");
  const { default: Fixture } = await server.ssrLoadModule("/RecordFixture.svelte");
  for (const name of examples) {
    const demo = fileURLToPath(new URL(name + "Basic.svelte", demos));
    const { default: Demo } = await server.ssrLoadModule(demo);
    let baseline;
    for (const expression of expressions) {
      const { body } = render(Fixture, { props: { Demo, expression } });
      const views = body.match(/<[^>]+ data-bless-view="[^"]+"[^>]*>/g) ?? [];
      assert(views.length > 0, name);
      if (name === "List") assert(views.some((tag) => tag.includes("bless-list-item")));
      for (const tag of views) {
        assert(tag.includes('data-bless-expression="' + expression + '"'), name + " " + expression);
        assert(tag.includes('data-expression-motion="off"'), name);
      }
      const text = body
        .replace(/<!--.*?-->/gs, "")
        .replace(/<[^>]*>/g, " ")
        .replace(/\s+/g, " ")
        .trim();
      assert(text, name);
      baseline ??= text;
      assert.equal(text, baseline, name + " " + expression);
    }
  }
  console.log(
    examples.length +
      " documentation examples preserved text and inherited all four Expressions with motion off",
  );
} finally {
  await server.close();
}
