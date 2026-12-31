import { copyText } from "@blessing-ui/core/utils/copyText";

/** A result belongs to one visit to one source, even if the reader later switches back. */
export function useCopy(source: () => unknown) {
  let visit = 0;
  let phase = $state<"idle" | "pending" | "copied" | "failed">("idle");
  let key = $state("");
  let timer: ReturnType<typeof setTimeout> | undefined;

  $effect(() => {
    source();
    phase = "idle";
    return () => {
      visit++;
      clearTimeout(timer);
    };
  });

  return {
    get copied() {
      return phase === "copied";
    },
    get failed() {
      return phase === "failed";
    },
    get key() {
      return key;
    },
    async write(value: string, timeout = 2000, item = "") {
      if (phase === "pending" && key === item) return false;
      const mine = ++visit;
      clearTimeout(timer);
      key = item;
      phase = "pending";
      try {
        await copyText(value, () => visit === mine);
      } catch {
        if (mine === visit) phase = "failed";
        return false;
      }
      if (mine !== visit) return false;
      phase = "copied";
      timer = setTimeout(() => (phase = "idle"), timeout);
      return true;
    },
  };
}
