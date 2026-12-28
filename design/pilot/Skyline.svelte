<script lang="ts">
  let { payroll }: { payroll: boolean } = $props();
  const sky = $props.id();
</script>

<svg class="skyline" viewBox="0 0 640 160" preserveAspectRatio="xMaxYMid slice" aria-hidden="true">
  <defs>
    <linearGradient id={sky} x2="0" y2="1">
      <stop stop-color={payroll ? "#90c7ec" : "#a6a8e2"} />
      <stop offset=".56" stop-color={payroll ? "#fee6c3" : "#ffbfba"} />
      <stop offset="1" stop-color="#ffe59d" />
    </linearGradient>
  </defs>
  <path fill={"url(#" + sky + ")"} d="M0 0H640V160H0Z" />
  <circle cx="431" cy="82" r="34" fill="#fff4c9" />
  <path
    fill="#fff1e2"
    opacity=".8"
    d="M226 35h169l-74-6q-23-27-52-2zm137 23h95l-55-3-12-3zm138-12h175V17q-16-21-51 4-25-6-38 14zm-6 6h73l-38 3z"
  />
  <path
    fill="#b883a7"
    d="M0 65L234 84 305 63 343 83 379 78 431 102 513 66 544 75 598 45 640 53V160H0Z"
  />
  <path fill="#746c99" d="M175 63L345 100 379 113 474 101 554 82 596 86 640 60V160H0Z" />
  {#each Array(22) as _, i}
    <g
      transform={"translate(" +
        (284 + i * 17) +
        "," +
        (111 - ((i * 23) % 31) * (payroll ? 2 : 0.68)) +
        ")"}
    >
      <path fill="#545477" d="M0 0H15V70H0Z" />
      <path stroke="#ffdaab" stroke-width="4" stroke-dasharray="3 5" d="M5 4v60M11 12v40" />
    </g>
  {/each}
  {#if !payroll}
    <g fill="#353454">
      <path
        d="M230 130H650V140H230zm106 0h10v30h-10zm148 0h10v30h-10zm127 0h10v30h-10zM374 35h3v99h-3zM582 14h4v120h-4z"
      />
      <path
        stroke="#353454"
        fill="none"
        d="M235 20Q355 60 375 42Q441 57 584 20L650 8M260 57Q416 83 584 47L650 39M360 53h30m179-14h32"
      />
      {#each [0, 1, 2, 3] as i}
        <g transform={"translate(" + (401 + i * 70) + ",107)"}>
          <rect width="68" height="22" rx="3" fill="#ffe7ce" />
          <path fill="#be4b68" d="M0 14H68V18H0Z" />
          <path stroke="#514461" stroke-width="8" stroke-dasharray="8 3" d="M3 8h63" />
          <path d="M5 21h12v2H5zm45 0h11v2H50z" />
        </g>
      {/each}
    </g>
  {/if}
  <path fill="#302b4b" d="M0 125L310 139L396 158L545 142L575 144L640 117V160H0Z" />
  <path
    stroke="#52425e"
    fill="none"
    d="M470 32q5-2 8 3 2-6 8-6m-34-8q3-2 6 1 2-4 6-4m-23 21q3-1 5 2 1-4 5-3"
  />
</svg>
