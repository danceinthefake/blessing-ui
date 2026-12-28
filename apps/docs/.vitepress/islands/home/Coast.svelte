<script lang="ts">
  const uid = $props.id();
  // Fixed positions keep the scene still across theme and Expression changes.
  const noise = (i: number) => Math.abs(Math.sin(i * 123.45) * 8765) % 1;
  // Batch small strokes into paths so each blade of grass doesn't need its own node.
  const strokes = (count: number, draw: (i: number) => string) =>
    Array.from({ length: count }, (_, i) => draw(i)).join("");
  const { round } = Math;
  const waves = strokes(
    88,
    (i) =>
      `M${round(noise(i) * 960)} ${373 + round(noise(i + 76) * 143)}h${round(noise(i + 55) * 96)}`,
  );
  const stars = strokes(
    72,
    (i) => `M${round(noise(i) * 960)} ${round(noise(i + 31) * 300)}h${round(noise(i + 3) * 2)}`,
  );
  const grass = [0, 1].map((offset) =>
    strokes(63, (n) => {
      const i = n * 2 + offset;
      return `M${i * 8} 610l-12 ${round(-24 - noise(i) * 94 - i * 0.29)}l27 92Z`;
    }),
  );
</script>

<svg class="coast" viewBox="0 0 960 600" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
  <defs>
    <linearGradient id="{uid}-sky" x2="0" y2="1">
      <stop stop-color="var(--zenith,#51a4ed)" /><stop
        offset=".48"
        stop-color="var(--sky,#abddfe)"
      /><stop offset=".71" stop-color="var(--horizon,#ffe1dc)" />
    </linearGradient>
    <linearGradient id="{uid}-glass" x2=".4" y2="1">
      <stop stop-color="var(--glass,#20385d)" /><stop
        offset=".65"
        stop-color="var(--reflection,#42678a)"
      /><stop offset="1" stop-color="var(--shine,#92b6bf)" />
    </linearGradient>
    <g id="{uid}-cloud">
      <path
        fill="var(--cloud,#ddecff)"
        d="M0 126Q21 110 71 109Q60 72 101 78Q102 51 130 50Q123 14 172 18Q226 -30 259 37Q299 28 299 79Q348 72 353 106L426 126Z"
      />
      <path
        fill="var(--rim,#fffefa)"
        d="M0 126Q21 110 71 109Q60 72 101 78Q102 51 130 50Q123 14 172 18Q226 -30 259 37Q299 28 299 79Q268 56 247 76Q222 43 195 74Q149 62 150 98Q102 83 96 118Z"
      />
      <path
        fill="var(--mist,#fff9f3)"
        d="M145 125Q198 112 229 116Q230 81 266 97Q317 66 337 111L421 126Z"
      />
    </g>
    <g id="{uid}-car">
      <rect width="304" height="119" rx="8" fill="#ddd7d9" />
      <rect y="5" width="304" height="98" fill="var(--train,#fff8e7)" />
      <path fill="#e97287" d="M0 11H304V16H0ZM0 72H304V88H0Z" />
      <path stroke="#8b8093" stroke-width="5" d="M0 101H304M24 0H99M205 0H288" />
      {#each [11, 249] as x (x)}
        <g transform="translate({x},20)">
          <rect width="44" height="76" fill="var(--door,#e6dce0)" stroke="#938a95" />
          <path stroke="#96889a" d="M22 0V76" />
          <rect x="3" y="4" width="16" height="38" rx="3" fill="url(#{uid}-glass)" />
          <rect x="25" y="4" width="16" height="38" rx="3" fill="url(#{uid}-glass)" />
          <rect y="52" width="44" height="16" fill="#d5627f" />
        </g>
      {/each}
      {#each [65, 125, 185] as x (x)}
        <rect {x} y="23" width="54" height="41" rx="4" fill="url(#{uid}-glass)" />
        <path d="M{x + 8} 63l25 -39h12l-25 39" fill="#bddcff" opacity=".36" />
      {/each}
      <path d="M0 108H304V120H0Z" fill="#343754" />
    </g>
    {#each [0, 1] as lit (lit)}
      <g id="{uid}-home-{lit}">
        <rect width="42" height="48" />
        <path fill="var(--roof,#556082)" d="M-3 0L9 -9H38L46 0ZM5 5H20V13H5ZM25 5H38V13H25Z" />
        {#if lit}<rect class="stars" x="6" y="6" width="12" height="6" fill="#ffcf89" />{/if}
      </g>
    {/each}
  </defs>
  <rect width="960" height="600" fill="url(#{uid}-sky)" />
  <path class="stars" stroke="white" stroke-linecap="round" stroke-width="2" d={stars} />
  <g class="sun" fill="#fff7de">
    <circle cx="296" cy="158" r="84" opacity=".1" />
    <circle cx="296" cy="158" r="56" opacity=".2" />
    <circle cx="296" cy="158" r="40" />
  </g>
  <path stroke="white" opacity=".8" stroke-width="2" d="M41 265L724 -12" />
  <use href="#{uid}-cloud" transform="translate(16 212) scale(.86)" />
  <use href="#{uid}-cloud" transform="translate(281 291) scale(.45)" />
  <use href="#{uid}-cloud" transform="translate(372 141) scale(1.32)" />
  <use href="#{uid}-cloud" transform="translate(690 210) scale(.96)" />
  <path
    fill="var(--hills,#91a7ce)"
    d="M0 346L91 295L159 344L241 323L371 367L501 309L558 321L660 289L960 338V453H0"
  />
  <rect y="369" width="960" height="231" fill="var(--sea,#6cb2d7)" />
  <path d={waves} stroke="white" stroke-width="2" opacity=".65" />
  <path fill="var(--town,#536d92)" d="M269 440L405 412L618 326L825 329L960 281V600H0V500Z" />
  {#each Array(98) as _, i (i)}
    {@const x = 338 + noise(i) * 620}
    {@const y = 462 - (x - 338) * 0.24 - noise(i + 57) * 65}
    <use
      href="#{uid}-home-{i % 3 ? 1 : 0}"
      x={round(x)}
      y={round(y)}
      fill={i % 2 ? "var(--house,#a4abc7)" : "var(--wall,#e7d5cf)"}
    />
  {/each}
  <g fill="none" stroke="var(--wire,#39466a)">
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
    {#each [0, 309, 618] as x (x)}<use href="#{uid}-car" {x} />{/each}
    <rect x="3" y="5" width="80" height="93" rx="9" fill="#334362" />
    <rect x="10" y="24" width="64" height="41" rx="4" fill="url(#{uid}-glass)" />
    <path stroke="#ffde99" stroke-width="6" d="M11 83H23M62 83H74" />
    <path stroke="#383455" stroke-width="24" d="M-320 129H951" />
  </g>
  <path d="M0 554L960 454V600H0" fill="#343952" />
  <path stroke="#f7af98" stroke-width="5" d="M0 560L960 462" />
  <path d={grass[0]} fill="#2c4e62" />
  <path d={grass[1]} fill="#426374" />
  <path d="M980 310Q812 32 430 45L789 25L972 158" fill="#50415a" />
  {#each Array(120) as _, i (i)}
    {@const x = 493 + noise(i) * 545}
    {@const y = noise(i + 12) * (x - 405) * 0.48 - 65}
    <circle
      cx={round(x)}
      cy={round(y)}
      r={12 + round(noise(i + 33) * 43)}
      fill={[
        "var(--shadow,#f497b3)",
        "var(--bloom,#ffbdd1)",
        "var(--petal,#ffd6dd)",
        "var(--light,#fff0ef)",
      ][i % 4]}
    />
  {/each}
  {#each Array(57) as _, i (i)}
    <path
      transform="translate({round(noise(i + 81) * 945)} {round(noise(i + 140) * 540)}) rotate({i *
        61}) scale({(0.31 + noise(i) * 0.78).toFixed(2)})"
      fill={i % 2 ? "#fff3f4" : "#ffabc1"}
      d="M0 0Q1 -7 14 -6L12 -3L17 -2Q8 6 0 0"
    />
  {/each}
</svg>

<style>
  .sun,
  .stars {
    display: none;
  }
  :global([data-theme="golden"]) .coast {
    --zenith: #a678aa;
    --sky: #ffaa76;
    --horizon: #ffeab0;
    --cloud: #f59484;
    --rim: #ffeac2;
    --mist: #ffd396;
    --hills: #a56e8a;
    --sea: #e89983;
    --town: #705571;
    --roof: #644971;
    --house: #b78090;
    --wall: #efb8a0;
    --wire: #46304f;
    --train: #ffd8b3;
    --door: #f7b798;
    --glass: #462f59;
    --reflection: #965683;
    --shine: #ffb279;
    --shadow: #d56586;
    --bloom: #ff97a2;
    --petal: #ffb799;
    --light: #ffe6be;
  }
  :global([data-theme="dark"]) .coast {
    --zenith: #101633;
    --sky: #374884;
    --horizon: #ba789c;
    --cloud: #434e88;
    --rim: #7174ad;
    --mist: #535e98;
    --hills: #2a3058;
    --sea: #344679;
    --town: #171f43;
    --roof: #222747;
    --house: #444b76;
    --wall: #555b8a;
    --wire: #12152e;
    --train: #989abe;
    --door: #696f99;
    --glass: #cf8462;
    --reflection: #ffd091;
    --shine: #fff4cd;
    --shadow: #443562;
    --bloom: #775184;
    --petal: #ab78a2;
    --light: #e0a9c4;
  }
  :global([data-theme="golden"]) .sun,
  :global([data-theme="dark"]) .sun,
  :global([data-theme="dark"]) .stars {
    display: inline;
  }
</style>
