<script>
  let { rows } = $props();
</script>

<div class="api">
  <table>
    <thead><tr><th>Name</th><th>Type</th><th>Default</th><th>Description</th></tr></thead>
    <tbody>
      {#each rows as row (row.name)}
        <tr>
          <th scope="row">{row.bindable ? "bind:" : ""}{row.name}{row.required ? "*" : ""}</th>
          <td><code>{row.type}</code></td><td>{row.default ?? "—"}</td><td>{row.description}</td>
        </tr>
      {/each}
    </tbody>
  </table>
</div>

<style>
  .api {
    overflow-x: auto;
  }
  table {
    min-width: 44rem;
    width: 100%;
    border-collapse: collapse;
    table-layout: fixed;
  }
  th,
  td {
    text-align: start;
    vertical-align: top;
    overflow-wrap: anywhere;
    padding: 0.5rem;
    border-bottom: 1px solid var(--bless-color-border);
  }
</style>
