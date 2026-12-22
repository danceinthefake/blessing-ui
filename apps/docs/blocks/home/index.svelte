<script lang="ts">
  import { provideExpression, type BlessExpressionOptions } from "blessing-ui";
  import { onMount } from "svelte";

  import {
    BlessBatteryLevel,
    BlessDeviceTile,
    BlessFloorPlan,
    BlessSceneButtons,
    BlessText,
    BlessThermostat,
    type BlessThermostatMode,
  } from "blessing-ui";
  import { mockHomeApi } from "./api";
  import { apply, matching, type BlessRoom, type Device, type Scene } from "./domain";

  let { expression, expressionMotion }: BlessExpressionOptions = $props();
  provideExpression(() => ({ expression, expressionMotion }));

  let rooms = $state<BlessRoom[]>([]);
  let devices = $state<Device[]>([]);
  let scenes = $state<Scene[]>([]);
  let roomId = $state("club");
  onMount(async () => {
    const [nextRooms, nextDevices, nextScenes] = await Promise.all([
      mockHomeApi.rooms(),
      mockHomeApi.devices(),
      mockHomeApi.scenes(),
    ]);
    rooms = nextRooms;
    devices = nextDevices.map((item) => ({ ...item, on: !!item.on }));
    scenes = nextScenes;
  });
  // the chosen scene follows the devices: a switch by hand can leave every scene
  let scene = $state("");
  let sceneFromDevices = false;
  $effect(() => {
    sceneFromDevices = true;
    scene = matching(devices, scenes) ?? "";
  });
  $effect(() => {
    const id = scene;
    if (sceneFromDevices) {
      sceneFromDevices = false;
      return;
    }
    const s = scenes.find((x) => x.id === id);
    if (!s) return;
    devices = apply(devices, s);
    for (const [d, on] of Object.entries(s.sets)) mockHomeApi.set(d, on);
  });
  function set(id: string, on: boolean) {
    const d = devices.find((x) => x.id === id);
    if (d) d.on = on;
    mockHomeApi.set(id, on);
  }
  let target = $state(23);
  let mode = $state<BlessThermostatMode>("cool");
  const batteries = $derived(
    devices.filter((d) => d.battery !== undefined).sort((a, b) => a.battery! - b.battery!),
  );
</script>

<div class="home">
  <section class="home__scenes" aria-labelledby="home-scenes">
    <BlessText id="home-scenes" as="h2" size="sm" weight="bold">Scenes</BlessText>
    <BlessSceneButtons bind:value={scene} {scenes} />
  </section>
  <BlessFloorPlan bind:value={roomId} {rooms} {devices} class="home__plan">
    {#snippet room({ room: r, devices: list })}
      <BlessText as="h3" size="sm" weight="bold">{r.name}</BlessText>
      <div class="home__tiles">
        {#each list as d (d.id)}
          <BlessDeviceTile
            bind:on={d.on}
            name={d.name}
            icon={d.icon}
            reading={(d as Device).battery !== undefined
              ? `Battery ${(d as Device).battery}%`
              : undefined}
          />
        {/each}
      </div>{/snippet}
  </BlessFloorPlan>
  <aside class="home__side">
    <BlessThermostat bind:value={target} bind:mode current={26.5} />
    <section aria-labelledby="home-batteries">
      <BlessText id="home-batteries" as="h2" size="sm" weight="bold">Batteries</BlessText>
      <ul role="list" class="home__batteries">
        {#each batteries as d (d.id)}
          <li>
            <span class="home__device">{d.name}</span>
            <BlessBatteryLevel level={d.battery!} label={d.name} />
          </li>
        {/each}
      </ul>
    </section>
  </aside>
</div>

<style>
  .home {
    display: grid;
    grid-template-columns: minmax(0, 2fr) minmax(240px, 1fr);
    gap: var(--bless-space-6);
    padding: var(--bless-space-6);
    align-items: start;
  }
  .home > * {
    min-width: 0;
  }
  .home__scenes {
    grid-column: 1 / -1;
  }
  .home :global(h2.bless-text),
  .home :global(h3.bless-text) {
    margin: 0 0 var(--bless-space-2);
  }
  .home__tiles {
    display: grid;
    grid-template-columns: repeat(auto-fill, minmax(150px, 1fr));
    gap: var(--bless-space-2);
  }
  .home__side {
    display: grid;
    gap: var(--bless-space-6);
  }
  .home__batteries li {
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: var(--bless-space-3);
    font-size: var(--bless-text-sm);
  }
  .home__batteries {
    display: grid;
    gap: var(--bless-space-3);
    margin: 0;
    padding: 0;
    list-style: none;
  }
  @media (max-width: 760px) {
    .home {
      grid-template-columns: minmax(0, 1fr);
      padding: var(--bless-space-4);
    }
  }
</style>
