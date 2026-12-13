<script lang="ts">
import { BlessButton, BlessInput, useDialog } from "blessing-ui";
// <BlessDialogHost /> is mounted once at the app root (this site does it in the theme layout)
const dialog = useDialog();
let result = $state<string>();

const RenameForm = defineComponent({
  props: { close: { type: Function, required: true }, current: String },
  setup(p) {
    let name = $state(p.current ?? "");
    return () => [
      h(BlessInput, {
        modelValue: name,
        "onUpdate:modelValue": (v: string | number) => (name = String(v)),
        placeholder: "new name",
        autofocus: true,
      }),
      h("div", { class: "row", style: "margin-top:12px;justify-content:flex-end" }, [
        h(
          BlessButton,
          { variant: "outline", size: "sm", onClick: () => p.close() },
          () => "Cancel",
        ),
        h(
          BlessButton,
          { color: "accent", size: "sm", onClick: () => p.close(name) },
          () => "Rename",
        ),
      ]),
    ];
  },
});

async function rename() {
  result = await dialog.open<string>({
    title: "Rename episode",
    component: RenameForm,
    props: { current: "第3話" },
    size: "sm",
  });
}
async function info() {
  await dialog.open({ title: "Heads up", text: "This modal was opened from code, no template needed." });
}
</script>

<div class="row"><BlessButton onclick={rename}>Rename…</BlessButton><BlessButton variant="outline" onclick={info}>Text only</BlessButton><small>result: {result ?? "—"}</small></div>
