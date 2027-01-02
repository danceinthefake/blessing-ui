<script lang="ts">
  import { BlessButton, BlessField, BlessForm, BlessInput, type BlessSchema } from "blessing-ui";

  // A Standard Schema is any object with `~standard.validate`. Zod, Valibot, and ArkType all have it.
  // This small one stands in for them, so the demo needs no library.
  const schema: BlessSchema<{ handle: string; age: number }> = {
    "~standard": {
      validate(v) {
        const { handle = "", age = "" } = v as Record<string, string>;
        const issues = [];
        if (!/^[a-z0-9_]+$/.test(handle))
          issues.push({ message: "Use lowercase letters, digits, and _", path: ["handle"] });
        if (!(Number(age) >= 13))
          issues.push({ message: "You must be 13 or older", path: ["age"] });
        return issues.length ? { issues } : { value: { handle, age: Number(age) } };
      },
    },
  };

  let result = $state("");
  // `value` is what the schema returned, so `age` is a number here
  const onSubmit = (_: FormData, __: SubmitEvent, value: unknown) =>
    (result = JSON.stringify(value));
</script>

<BlessForm {schema} style="max-width: 420px" onsubmit={onSubmit}>
  {#snippet children({ errors })}<BlessField label="Handle" required>
      <BlessInput name="handle" placeholder="megumi" />
    </BlessField><BlessField label="Age" required>
      <BlessInput name="age" placeholder="17" />
    </BlessField>{#if errors[""]}
      <p role="alert">{errors[""]}</p>
    {/if}
    <div class="row"><BlessButton type="submit">Save profile</BlessButton></div>
    {#if result}
      <small>submitted: {result}</small>
    {/if}
  {/snippet}
</BlessForm>
