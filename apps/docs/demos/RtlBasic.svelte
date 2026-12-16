<script lang="ts">
  import {
    BlessAlert,
    BlessBreadcrumb,
    BlessButton,
    BlessCard,
    BlessCheckbox,
    BlessInput,
    BlessList,
    BlessListItem,
    BlessSteps,
    BlessSwitch,
    BlessTabs,
    BlessText,
  } from "blessing-ui";

  let dir = $state<"rtl" | "ltr">("rtl");
  let tab = $state("news");
  let step = $state(1);
</script>

<div class="row" style="margin-bottom: 16px">
  <BlessSwitch bind:checked={() => dir === "rtl", (checked) => (dir = checked ? "rtl" : "ltr")}>
    dir="{dir}"
  </BlessSwitch>
  <small>hover a control — it leans the other way</small>
</div>
<div {dir} class="col" style="gap: 20px">
  <BlessBreadcrumb
    items={[
      { label: "الرئيسية", href: "#" },
      { label: "الأخبار", href: "#" },
      { label: "التفاصيل" },
    ]}
  />
  <BlessTabs
    bind:value={tab}
    tabs={[
      { value: "news", label: "الأخبار" },
      { value: "onair", label: "البث" },
      { value: "story", label: "القصة" },
    ]}
    label="Sections"
  />
  <BlessSteps
    bind:value={step}
    steps={[{ label: "الحساب" }, { label: "الفريق" }, { label: "المظهر" }]}
    clickable
  />
  <BlessAlert color="accent" title="تنبيه">النص يبدأ من اليمين؛ الحافة الملوّنة تتبعه.</BlessAlert>
  <BlessCard label="جديد">
    <BlessText as="p" weight="bold">صندوق بلو-راي</BlessText>
    <BlessText as="p" size="sm" muted>يصدر في 24 ديسمبر</BlessText>
  </BlessCard>
  <BlessList>
    <BlessListItem meta="2026.09.20" badge>الإعلان عن صندوق بلو-راي</BlessListItem>
    <BlessListItem meta="2026.09.01">فعالية خاصة</BlessListItem>
  </BlessList>
  <BlessInput placeholder="بحث" aria-label="بحث">
    {#snippet prefix()}
      ⌕{/snippet}
  </BlessInput>
  <div class="row">
    <BlessCheckbox checked={true}>تذكرني</BlessCheckbox>
    <BlessButton>تسجيل الدخول</BlessButton>
    <BlessButton variant="outline">إلغاء</BlessButton>
  </div>
</div>
