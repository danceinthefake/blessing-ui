<script lang="ts">
  import { BlessLanguageSwitcher, BlessText } from "blessing-ui";

  let lang = $state("en");
  const languages = [
    { code: "en", label: "English" },
    { code: "id", label: "Bahasa Indonesia" },
    { code: "ja", label: "日本語" },
    { code: "ar", label: "العربية" },
  ];
</script>

<BlessLanguageSwitcher bind:value={lang} {languages} /><BlessText as="p" size="sm" muted>
  Current: {lang}
</BlessText>
