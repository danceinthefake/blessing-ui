<script lang="ts">
  import { BlessLanguageSwitcher } from "blessing-ui";

  const current = "en";
  const languages = [
    { code: "en", label: "English" },
    { code: "id", label: "Bahasa Indonesia" },
    { code: "ja", label: "日本語" },
  ];
</script>

<BlessLanguageSwitcher
  value={current}
  {languages}
  href={(code) => (code === current ? "#" : `#${code}`)}
/>
