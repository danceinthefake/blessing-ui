<script lang="ts">
  import { BlessCombobox, BlessLabel, type BlessOption } from "blessing-ui";
  let options = $state<BlessOption<string>[]>([
    { value: "megumi", label: "加藤恵" },
    { value: "eriri", label: "澤村・スペンサー・英梨々" },
    { value: "utaha", label: "霞ヶ丘詩羽" },
    { value: "michiru", label: "氷堂美智留" },
    { value: "izumi", label: "波島出海" },
    { value: "tomoya", label: "安芸倫也", disabled: true },
  ]);
  let one = $state<string>();
  let many = $state<string[]>(["megumi", "eriri"]);
  function create(label: string) {
    const value = label.toLowerCase().replace(/\s+/g, "-");
    options.push({ value, label });
    many.push(value);
  }
</script>

<div class="row" style="align-items: flex-start">
  <div class="col">
    <BlessLabel for="d-one">Single</BlessLabel>
    <BlessCombobox id="d-one" bind:value={one} {options} placeholder="Search heroine…" />
    <small>value: {one}</small>
  </div>
  <div class="col">
    <BlessLabel for="d-many">Multiple + creatable</BlessLabel>
    <BlessCombobox
      id="d-many"
      bind:value={many}
      {options}
      multiple
      creatable
      placeholder="Add…"
      oncreate={create}
    />
    <small>values: {JSON.stringify(many, null, 2)}</small>
  </div>
  <div class="col">
    <BlessLabel>Disabled / invalid</BlessLabel>
    <BlessCombobox {options} value="megumi" disabled label="Disabled example" />
    <BlessCombobox {options} invalid placeholder="invalid" size="sm" label="Invalid example" />
  </div>
</div>
