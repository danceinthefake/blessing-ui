---
title: DeployList
---

# DeployList

Cari versi yang sedang tayang.

<Demo lang="en">
  <DeployListBasic />
  <template #code>

<<< ../../demos/DeployListBasic.svelte

  </template>
</Demo>

## Penggunaan {#usage}

Periksa status di `deploys`. Bedakan penerbitan ulang lewat `onredeploy` dari pemulihan versi terdahulu lewat `onrollback`.

```ts
import { BlessDeployList } from "blessing-ui";
```

## API

<PropsTable name="BlessDeployList" />

<script setup>
import DeployListBasic from "../../demos/DeployListBasic.svelte?island";
</script>
