<script lang="ts">
  let { lang = "en" }: { lang?: string } = $props();
  let calm = $state(
    typeof document !== "undefined" && document.documentElement.dataset.motion === "calm",
  );

  function toggle() {
    calm = !calm;
    if (calm) document.documentElement.dataset.motion = "calm";
    else delete document.documentElement.dataset.motion;
    try {
      if (calm) localStorage.setItem("bless-motion", "calm");
      else localStorage.removeItem("bless-motion");
    } catch {}
  }
</script>

<button
  type="button"
  role="switch"
  aria-checked={calm}
  title={lang === "id" ? "Animasi memudar saja, tanpa bergeser" : "Animations fade without moving"}
  onclick={toggle}
>
  {lang === "id" ? "Gerak tenang" : "Calm motion"}
  <span aria-hidden="true"></span>
</button>

<style>
  button[role="switch"] {
    margin-top: 10px;
    padding: 0 8px;
    min-height: 54px;
    width: 100%;
    justify-content: space-between;
    font-weight: 600;
  }
  span {
    display: flex;
    width: 38px;
    border-radius: 50px;
    padding: 3px;
    box-shadow: inset 0 0 0 1.5px currentColor;
  }
  span::before {
    content: "";
    background: var(--bless-color-text);
    width: 16px;
    height: 16px;
    border-radius: 50%;
  }
  [aria-checked="true"] span {
    justify-content: flex-end;
    background: var(--bless-color-text);
  }
  [aria-checked="true"] span::before {
    background: var(--bless-color-surface);
  }
  @media (max-width: 767px), (max-height: 670px) {
    button[role="switch"] {
      min-height: 44px;
      margin-top: 4px;
    }
  }
  @media (forced-colors: active) {
    span {
      border: 1px solid ButtonText;
    }
    span::before,
    [aria-checked="true"] span::before {
      background: ButtonText;
    }
  }
</style>
