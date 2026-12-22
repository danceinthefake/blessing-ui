<script lang="ts">
  // Fixed positions keep the scene still across theme and Expression changes.
  const noise = (i: number) => Math.abs(Math.sin(i * 123.45) * 8765) % 1;
</script>

<svg viewBox="0 0 960 600" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
  <defs>
    <linearGradient id="sky" x2="0" y2="1">
      <stop stop-color="#51a4ed" /><stop offset=".48" stop-color="#abddfe" /><stop
        offset=".71"
        stop-color="#ffe1dc"
      />
    </linearGradient>
    <linearGradient id="glass" x2=".4" y2="1">
      <stop stop-color="#20385d" /><stop offset=".65" stop-color="#42678a" /><stop
        offset="1"
        stop-color="#92b6bf"
      />
    </linearGradient>
    <g id="cloud">
      <path
        fill="#ddecff"
        d="M0 126Q21 110 71 109Q60 72 101 78Q102 51 130 50Q123 14 172 18Q226 -30 259 37Q299 28 299 79Q348 72 353 106L426 126Z"
      />
      <path
        fill="#fffefa"
        d="M0 126Q21 110 71 109Q60 72 101 78Q102 51 130 50Q123 14 172 18Q226 -30 259 37Q299 28 299 79Q268 56 247 76Q222 43 195 74Q149 62 150 98Q102 83 96 118Z"
      />
      <path fill="#fff9f3" d="M145 125Q198 112 229 116Q230 81 266 97Q317 66 337 111L421 126Z" />
    </g>
    <g id="car">
      <rect width="304" height="119" rx="8" fill="#ddd7d9" />
      <rect y="5" width="304" height="98" fill="#fff8e7" />
      <path fill="#e97287" d="M0 11H304V16H0ZM0 72H304V88H0Z" />
      <path stroke="#8b8093" stroke-width="5" d="M0 101H304M24 0H99M205 0H288" />
      {#each [11, 249] as x}
        <g transform="translate({x},20)">
          <rect width="44" height="76" fill="#e6dce0" stroke="#938a95" />
          <path stroke="#96889a" d="M22 0V76" />
          <rect x="3" y="4" width="16" height="38" rx="3" fill="url(#glass)" />
          <rect x="25" y="4" width="16" height="38" rx="3" fill="url(#glass)" />
          <rect y="52" width="44" height="16" fill="#d5627f" />
        </g>
      {/each}
      {#each [65, 125, 185] as x}
        <rect {x} y="23" width="54" height="41" rx="4" fill="url(#glass)" />
        <path d="M{x + 8} 63l25 -39h12l-25 39" fill="#bddcff" opacity=".36" />
      {/each}
      <path d="M0 108H304V120H0Z" fill="#343754" />
    </g>
  </defs>
  <rect width="960" height="600" fill="url(#sky)" />
  <path stroke="white" opacity=".8" stroke-width="2" d="M41 265L724 -12" />
  <use href="#cloud" transform="translate(16 212) scale(.86)" />
  <use href="#cloud" transform="translate(281 291) scale(.45)" />
  <use href="#cloud" transform="translate(372 141) scale(1.32)" />
  <use href="#cloud" transform="translate(690 210) scale(.96)" />
  <path
    fill="#91a7ce"
    d="M0 346L91 295L159 344L241 323L371 367L501 309L558 321L660 289L960 338V453H0"
  />
  <rect y="369" width="960" height="231" fill="#6cb2d7" />
  {#each Array(88) as _, i}
    <rect
      x={noise(i) * 960}
      y={373 + noise(i + 76) * 143}
      width={noise(i + 55) * 96}
      height="2"
      fill="#fff"
      opacity=".65"
    />
  {/each}
  <path fill="#536d92" d="M269 440L405 412L618 326L825 329L960 281V600H0V500Z" />
  {#each Array(98) as _, i}
    {@const x = 338 + noise(i) * 620}
    {@const y = 462 - (x - 338) * 0.24 - noise(i + 57) * 65}
    <g transform="translate({x},{y})">
      <rect width="42" height="48" fill={i % 2 ? "#a4abc7" : "#e7d5cf"} />
      <path fill="#556082" d="M-3 0L9 -9H38L46 0ZM5 5H20V13H5ZM25 5H38V13H25Z" />
    </g>
  {/each}
  <g fill="none" stroke="#39466a">
    <path
      d="M-22 194Q315 329 711 140L1024 -11M0 221Q315 343 714 163L999 36M40 327L710 225L960 149"
      stroke-width="2"
    />
    <path d="M710 113L722 420M368 253L375 451" stroke-width="9" />
    <path d="M642 149L760 135M655 172L765 159M324 278L407 268M667 229L755 218" stroke-width="6" />
    <path
      d="M671 146L672 130M692 143L693 127M734 139L735 123M648 150L711 207L756 139"
      stroke-width="4"
    />
    <path d="M425 139q12 -5 20 7q4 -12 17 -14M472 103q8 -2 14 5q2 -9 11 -9" stroke-width="3" />
  </g>
  <g transform="matrix(1 -.115 0 1 226 428)">
    {#each [0, 309, 618] as x}<use href="#car" {x} />{/each}
    <rect x="3" y="5" width="80" height="93" rx="9" fill="#334362" />
    <rect x="10" y="24" width="64" height="41" rx="4" fill="url(#glass)" />
    <path stroke="#ffde99" stroke-width="6" d="M11 83H23M62 83H74" />
    <path stroke="#383455" stroke-width="24" d="M-320 129H951" />
  </g>
  <path d="M0 554L960 454V600H0" fill="#343952" />
  <path stroke="#f7af98" stroke-width="5" d="M0 560L960 462" />
  {#each Array(125) as _, i}
    <path
      d="M{i * 8} 610l-12 {-24 - noise(i) * 94 - i * 0.29}l27 92Z"
      fill={i % 2 ? "#426374" : "#2c4e62"}
    />
  {/each}
  <path d="M980 310Q812 32 430 45L789 25L972 158" fill="#50415a" />
  {#each Array(220) as _, i}
    {@const x = 493 + noise(i) * 545}
    {@const y = noise(i + 12) * (x - 405) * 0.48 - 65}
    <circle
      cx={x}
      cy={y}
      r={12 + noise(i + 33) * 43}
      fill={["#f497b3", "#ffbdd1", "#ffd6dd", "#fff0ef"][i % 4]}
    />
  {/each}
  {#each Array(57) as _, i}
    <path
      transform="translate({noise(i + 81) * 945} {noise(i + 140) * 540}) rotate({i *
        61}) scale({0.31 + noise(i) * 0.78})"
      fill={i % 2 ? "#fff3f4" : "#ffabc1"}
      d="M0 0Q1 -7 14 -6L12 -3L17 -2Q8 6 0 0"
    />
  {/each}
</svg>
