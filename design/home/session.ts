import { mount } from "svelte";
import { choice } from "./view";
import { outcomes, resultFor } from "./delivery";
import { weeks } from "./weeks";
import { expressions } from "./settings";

const target = document.getElementById("app")!;
const task = new URLSearchParams(location.search).get("task");
const lang = choice("lang", ["en", "id"], "en");
const id = lang === "id";
if (task === "writer" || task === "payroll") {
  await import("../pilot/studio.css");
  const { default: DeliveryTask } = await import("./DeliveryTask.svelte");
  document.documentElement.lang = lang;
  document.title =
    task === "writer"
      ? id
        ? "Bab 4"
        : "Chapter 4"
      : id
        ? "Lembar waktu"
        : "Timesheet";
  mount(DeliveryTask, {
    target,
    props: {
      payroll: task === "payroll",
      trial: outcomes[resultFor(task, "case")].trial,
      id,
      expression: choice("expression", expressions, "continuity"),
    },
  });
} else if (task === "review") {
  await import("./home.css");
  const { default: Reconcile } = await import("./Reconcile.svelte");
  document.documentElement.lang = lang;
  document.title = id ? "Jam kerja Rina" : "Rina’s hours";
  mount(Reconcile, {
    target,
    props: {
      layout: choice("layout", ["a", "b"] as const, "b"),
      week: choice("week", weeks, 16),
    },
  });
} else if (!task) {
  await import("./home.css");
  const { default: Moderator } = await import("./Moderator.svelte");
  document.title = "Moderator setup · Blessing UI";
  mount(Moderator, { target });
} else {
  target.textContent = "This task link is incomplete.";
}
