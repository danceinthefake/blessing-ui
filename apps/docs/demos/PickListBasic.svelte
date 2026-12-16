<script lang="ts">
  import { BlessPickList } from "blessing-ui";
  let source = $state([
    { value: "megumi", label: "加藤恵" },
    { value: "eriri", label: "英梨々" },
    { value: "utaha", label: "詩羽" },
    { value: "michiru", label: "美智留" },
    { value: "izumi", label: "出海" },
  ]);
  let target = $state([{ value: "tomoya", label: "倫也" }]);
</script>

<div style="max-width: 560px">
  <BlessPickList bind:source bind:target labels={{ source: "Cast", target: "Main" }} rows={4} />
</div>
