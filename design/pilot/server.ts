import { render } from "svelte/server";
import App from "./App.svelte";

export function renderPilot() {
  return render(App).body;
}
