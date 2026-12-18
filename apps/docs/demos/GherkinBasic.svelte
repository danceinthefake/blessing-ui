<script lang="ts">
  import { BlessGherkin } from "blessing-ui";
  import type { BlessGherkinExample } from "blessing-ui";

  const code = `@palette @contrast
# Verify accent contrast across moods
Scenario Outline: Derived palette passes AA contrast
  Given a petal color of "<petal>"
  When derivePalette runs for "<mood>"
  Then accentText reaches at least <ratio> contrast

`;

  const examples: BlessGherkinExample[] = [
    {
      name: "Built-in petals",
      headers: ["petal", "mood", "ratio"],
      rows: [
        ["#e85078", "daylight", "4.5:1"],
        ["#4090d0", "golden", "4.5:1"],
        ["#c8e018", "night", "4.5:1"],
      ],
    },
  ];
</script>

<div class="col" style="max-width: none">
  <BlessGherkin
    title="palette.feature"
    description="Tokenizes Gherkin keywords, tags, comments, and placeholders, with an optional Examples table."
    {code}
    {examples}
  />
</div>
