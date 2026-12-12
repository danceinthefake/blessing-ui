// One test for each defect that a bug hunt found and the component tests did not cover.
import { mount } from "@vue/test-utils";
import { nextTick, ref } from "vue";
import BlessAvailabilityGrid from "./components/BlessAvailabilityGrid.vue";
import BlessChatHistory from "./components/BlessChatHistory.vue";
import BlessCombobox from "./components/BlessCombobox.vue";
import BlessCommand from "./components/BlessCommand.vue";
import BlessCountUp from "./components/BlessCountUp.vue";
import BlessCsvImport from "./components/BlessCsvImport.vue";
import BlessDataTable from "./components/BlessDataTable.vue";
import BlessDateTimePicker from "./components/BlessDateTimePicker.vue";
import BlessEmojiPicker from "./components/BlessEmojiPicker.vue";
import BlessInputNumber from "./components/BlessInputNumber.vue";
import BlessInputTags from "./components/BlessInputTags.vue";
import BlessMeasureConverter from "./components/BlessMeasureConverter.vue";
import BlessOpeningHours from "./components/BlessOpeningHours.vue";
import BlessPlaceSearch from "./components/BlessPlaceSearch.vue";
import BlessQueryBuilder from "./components/BlessQueryBuilder.vue";
import BlessQuestionnaire from "./components/BlessQuestionnaire.vue";
import BlessRangeCalendar from "./components/BlessRangeCalendar.vue";
import BlessRecurrencePicker from "./components/BlessRecurrencePicker.vue";
import BlessSavedForm from "./components/BlessSavedForm.vue";
import BlessSpreadsheet from "./components/BlessSpreadsheet.vue";
import BlessTimePicker from "./components/BlessTimePicker.vue";
import BlessTimer from "./components/BlessTimer.vue";
import BlessUploader from "./components/BlessUploader.vue";
import { niceTicks } from "./components/chart";
import { blessCronNext } from "./components/cron";
import { copyText } from "./composables/copyText";
import { useDataTable } from "./composables/useDataTable";

const last = (w: { emitted: (e: string) => unknown[][] | undefined }, e = "update:modelValue") =>
  w.emitted(e)?.at(-1)?.[0];
afterEach(() => {
  vi.useRealTimers();
  vi.restoreAllMocks();
  vi.unstubAllGlobals();
  document.body.innerHTML = "";
});

describe("InputNumber keeps the text that a person types", () => {
  const type = async (texts: string[], start: number | null = null) => {
    const w = mount(BlessInputNumber, {
      props: {
        step: 0.1,
        modelValue: start,
        "onUpdate:modelValue": (v: number | null) => w.setProps({ modelValue: v }),
      },
    });
    const el = w.find<HTMLInputElement>("input");
    await el.trigger("focus");
    for (const t of texts) await el.setValue(t);
    return { w, text: el.element.value, value: w.props("modelValue") };
  };
  test("the decimal point stays after its last digit goes", async () => {
    expect((await type(["1", "1.", "1.5", "1."])).text).toBe("1.");
  });
  test("a minus sign can replace a value", async () => {
    expect((await type(["-"], 5)).text).toBe("-");
  });
  test("a second point does not give NaN", async () => {
    expect((await type(["1.2.3"])).value).toBe(1.2);
  });
  test("the arrow keys still change the text", async () => {
    const { w } = await type(["1.5"]);
    await w.find("input").trigger("keydown", { key: "ArrowUp" });
    expect(w.find<HTMLInputElement>("input").element.value).toBe("1.6");
  });
});

test("DateTimePicker: a cleared time keeps the date", async () => {
  vi.stubGlobal("matchMedia", () => ({
    matches: false,
    addEventListener() {},
    removeEventListener() {},
  }));
  const w = mount(BlessDateTimePicker, {
    props: {
      modelValue: "2026-03-04T10:30",
      "onUpdate:modelValue": (v: string | undefined) => w.setProps({ modelValue: v }),
    },
  });
  await w.find("input[type=time]").setValue("");
  expect(w.props("modelValue")).toBeUndefined();
  await w.find("input[type=time]").setValue("11:00");
  expect(w.props("modelValue")).toBe("2026-03-04T11:00");
});

test("CountUp: a frame that starts before the count does not go below zero", async () => {
  const frames: FrameRequestCallback[] = [];
  vi.stubGlobal("requestAnimationFrame", (f: FrameRequestCallback) => frames.push(f));
  vi.spyOn(performance, "now").mockReturnValue(1000);
  const w = mount(BlessCountUp, { props: { value: 100, locale: "en" } });
  frames[0]!(984);
  await nextTick();
  expect(w.find(".bless-countup__visual").text()).toBe("0");
  vi.unstubAllGlobals();
});

describe("PlaceSearch", () => {
  const places = ["a", "b", "c"].map((id) => ({ id, name: `Place ${id}` }));
  const setup = (search: (q: string) => Promise<typeof places>) =>
    mount(BlessPlaceSearch, { props: { search, delay: 0, minLength: 2 } });
  const settle = () => vi.advanceTimersByTimeAsync(5);
  beforeEach(() => void vi.useFakeTimers());
  test("a result that comes after the choice does not open the list again", async () => {
    let finish = (_: typeof places) => {};
    const w = setup((q) =>
      q === "slow" ? new Promise((r) => (finish = r)) : Promise.resolve(places),
    );
    const el = w.find("input");
    await el.setValue("fast");
    await settle();
    await el.setValue("slow");
    await settle();
    await w.findAll("[role=option]")[0]!.trigger("mousedown");
    finish(places);
    await settle();
    expect(el.attributes("aria-expanded")).toBe("false");
  });
  test("a result for text that is now too short does not show", async () => {
    let finish = (_: typeof places) => {};
    const w = setup(() => new Promise((r) => (finish = r)));
    await w.find("input").setValue("slow");
    await settle();
    await w.find("input").setValue("s");
    finish(places);
    await settle();
    expect(w.findAll("[role=option]")).toHaveLength(0);
  });
  test("ArrowUp from the field goes to the last result", async () => {
    const w = setup(() => Promise.resolve(places));
    await w.find("input").setValue("place");
    await settle();
    await w.find("input").trigger("keydown", { key: "ArrowUp" });
    expect(w.findAll("[role=option]")[2]!.attributes("aria-selected")).toBe("true");
  });
});

describe("Enter that confirms an input method does not act", () => {
  // Chromium sets isComposing. Safari sends the key after the composition, with keyCode 229.
  for (const ime of [{ isComposing: true }, { keyCode: 229 }]) {
    const how = Object.keys(ime)[0];
    const enter = { key: "Enter", ...ime };
    test(`InputTags (${how})`, async () => {
      const w = mount(BlessInputTags);
      await w.find("input").setValue("にほん");
      await w.find("input").trigger("keydown", enter);
      expect(w.emitted("update:modelValue")).toBeUndefined();
    });
    test(`Combobox (${how})`, async () => {
      const w = mount(BlessCombobox, { props: { options: [{ value: "a", label: "A" }] } });
      await w.find("input").trigger("focus");
      await w.find("input").trigger("keydown", enter);
      expect(w.emitted("update:modelValue")).toBeUndefined();
    });
    test(`Command (${how})`, async () => {
      const w = mount(BlessCommand, {
        props: { inline: true, items: [{ value: "a", label: "A" }] },
      });
      await w.find("input").trigger("keydown", enter);
      expect(w.emitted("select")).toBeUndefined();
    });
    test(`EmojiPicker (${how})`, async () => {
      const w = mount(BlessEmojiPicker);
      await w.find("input").trigger("keydown", enter);
      expect(w.emitted("select")).toBeUndefined();
    });
    test(`Spreadsheet (${how})`, async () => {
      const w = mount(BlessSpreadsheet, { props: { modelValue: [["x"]] } });
      await w.find("[data-cell='0:0']").trigger("dblclick");
      await w.find(".bless-spreadsheet__input").trigger("keydown", enter);
      expect(w.find(".bless-spreadsheet__input").exists()).toBe(true);
    });
  }
});

test("RecurrencePicker: the end date starts at the local day, not the UTC day", async () => {
  vi.useFakeTimers({ toFake: ["Date"] });
  // whatever the zone of the machine, one of these two moments has a UTC day that is not the local day
  for (const hour of [0, 23]) {
    vi.setSystemTime(new Date(2026, 4, 10, hour, 30));
    const w = mount(BlessRecurrencePicker);
    await w.findAll("input[type=radio]")[2]!.trigger("change");
    expect((last(w) as { end: { until: string } }).end.until).toBe("2026-05-10");
  }
});

test("RangeCalendar: the arrow keys follow right-to-left order", async () => {
  const w = mount(BlessRangeCalendar, {
    props: { month: "2026-05" },
    attrs: { style: "direction: rtl" },
    attachTo: document.body,
  });
  await nextTick();
  const day = w.find<HTMLElement>("[data-day='2026-05-10']");
  day.element.style.direction = "rtl";
  await day.trigger("keydown", { key: "ArrowLeft" });
  await nextTick();
  expect((document.activeElement as HTMLElement).dataset.day).toBe("2026-05-11");
});

describe("useDataTable", () => {
  test("dates sort by time, and empty cells go last", () => {
    const at = (s: string) => ({ id: s, when: s ? new Date(`${s}T00:00:00`) : null });
    // Thursday, Friday, Monday: the order of the weekday names is not the order of time
    const t = useDataTable([at("2026-01-05"), at(""), at("2026-01-01"), at("2026-01-02")], {
      rowKey: "id",
    });
    t.sortBy("when");
    expect(t.sorted.value.map((r) => r.id)).toEqual(["2026-01-01", "2026-01-02", "2026-01-05", ""]);
  });
  test("the page follows when the rows become fewer", async () => {
    const rows = ref(Array.from({ length: 30 }, (_, id) => ({ id })));
    const t = useDataTable(rows, { rowKey: "id", pageSize: 10 });
    t.state.page = 3;
    rows.value = rows.value.slice(0, 12);
    await nextTick();
    expect(t.state.page).toBe(2);
  });
});

test("DataTable: the column menu and the page sizes use the labels", () => {
  const w = mount(BlessDataTable, {
    props: {
      rowKey: "id",
      columns: [{ key: "id", label: "Id" }],
      rows: [{ id: 1 }],
      selectable: true,
      labels: {
        columns: "Kolom",
        perPage: (n: number) => `${n} / halaman`,
        row: (n: number) => `baris ${n}`,
      },
    },
  });
  expect(w.find(".bless-menu").text()).toContain("Kolom");
  expect(w.find(".bless-datatable__size").text()).toContain("10 / halaman");
  expect(w.html()).toContain("Select baris 1");
});

describe("Combobox", () => {
  test("the create row uses the labels", async () => {
    const w = mount(BlessCombobox, {
      props: { options: [], creatable: true, labels: { create: (n: string) => `Buat ${n}` } },
    });
    await w.find("input").setValue("x");
    expect(w.find(".bless-combobox__option--create").text()).toBe("Buat x");
  });
  test("Enter on a disabled option does not create a new one", async () => {
    const w = mount(BlessCombobox, {
      props: { options: [{ value: "a", label: "Apple", disabled: true }], creatable: true },
    });
    await w.find("input").setValue("app");
    await w.find("input").trigger("keydown", { key: "Enter" });
    expect(w.emitted("create")).toBeUndefined();
  });
});

test("CsvImport: headers in another script do not match each other", async () => {
  const w = mount(BlessCsvImport, {
    props: {
      fields: [
        { key: "city", label: "住所", required: true },
        { key: "name", label: "名前" },
      ],
    },
  });
  (w.vm as unknown as { loadText: (s: string) => void }).loadText("名前,電話\n恵,090");
  await nextTick();
  const picked = w.findAll("select").map((s) => s.element.selectedOptions[0]?.text);
  expect(picked[0]).not.toBe("名前");
  expect(picked[1]).toBe("名前");
});

test("OpeningHours: the same weekday next week is not today", () => {
  const monday = [{ open: "09:00", close: "10:00" }];
  const w = mount(BlessOpeningHours, {
    props: {
      hours: [monday, [], [], [], [], [], []],
      timeZone: "UTC",
      now: Date.UTC(2026, 0, 5, 11),
    },
  });
  expect(w.text()).toContain("opens Monday at");
});

test("cron: a step in one day field and a value in the other must both match", () => {
  // Mondays with an odd date, as in Vixie cron
  const runs = blessCronNext("0 0 */2 * 1", new Date(2026, 0, 1), 3);
  expect(runs.map((d) => [d.getDay(), d.getDate() % 2])).toEqual([
    [1, 1],
    [1, 1],
    [1, 1],
  ]);
  const every = blessCronNext("0 0 */2 * *", new Date(2026, 0, 1), 2);
  expect(every.map((d) => d.getDate())).toEqual([3, 5]);
});

describe("Timer", () => {
  beforeEach(
    () => void vi.useFakeTimers({ toFake: ["setInterval", "clearInterval", "performance"] }),
  );
  const clock = (w: ReturnType<typeof mount>) => w.find(".bless-timer__clock").text();
  test("runs at once when the parent starts with running", async () => {
    const w = mount(BlessTimer, { props: { duration: 10, running: true } });
    vi.advanceTimersByTime(3000);
    await nextTick();
    expect(clock(w)).toBe("00:07");
  });
  test("an equal list of phases does not start the clock again", async () => {
    const phases = () => [{ label: "Work", seconds: 10 }];
    const w = mount(BlessTimer, { props: { mode: "interval", phases: phases(), autostart: true } });
    await nextTick();
    vi.advanceTimersByTime(3000);
    await w.setProps({ phases: phases() });
    expect(clock(w)).toBe("00:07");
  });
});

describe("Uploader", () => {
  type Args = [unknown, (n: number) => void, () => void, (m?: string) => void];
  test("a cancelled file stays cancelled when the upload ends later", async () => {
    const w = mount(BlessUploader, { props: { auto: true } });
    const vm = w.vm as unknown as { queue: { status: string }[] };
    w.findComponent({ name: "BlessFileInput" }).vm.$emit("update:modelValue", [
      new File(["x"], "a.txt"),
    ]);
    await nextTick();
    const [, , done] = w.emitted("upload")![0] as Args;
    vm.queue[0]!.status = "cancelled";
    done();
    expect(vm.queue[0]!.status).toBe("cancelled");
    expect(w.emitted("finish")).toBeUndefined();
  });
  test("a small file does not show 0 KB", async () => {
    const w = mount(BlessUploader);
    w.findComponent({ name: "BlessFileInput" }).vm.$emit("update:modelValue", [
      new File(["abc"], "a.txt"),
    ]);
    await nextTick();
    expect(w.text()).toContain("3 B");
  });
});

test("SavedForm: the last change is saved when the form goes away", async () => {
  const w = mount(BlessSavedForm, {
    props: { storageKey: "hunt", modelValue: { a: "" }, delay: 600 },
  });
  await w.setProps({ modelValue: { a: "typed" } });
  w.unmount();
  expect(JSON.parse(localStorage.getItem("hunt") ?? "{}").values).toEqual({ a: "typed" });
  localStorage.removeItem("hunt");
});

test("copyText removes its helper when the browser cannot copy", async () => {
  await copyText("x").catch(() => {});
  expect(document.querySelector("textarea")).toBeNull();
});

test("a step of 0 does not hang the time lists", () => {
  // the loops stop at their first step that does not move; without a guard this test never ends
  expect(
    mount(BlessTimePicker, { props: { step: 0, max: "00:02" } }).findAll("option").length,
  ).toBeLessThan(5);
  mount(BlessAvailabilityGrid, {
    props: { days: ["Mon"], dayStart: 9, dayEnd: 10, step: 0 } as never,
  });
});

test("MeasureConverter: an empty field does not give text to the parent", async () => {
  const w = mount(BlessMeasureConverter);
  await w.find("input").setValue("");
  expect(
    w
      .emitted("update:amount")
      ?.flat()
      .every((v) => typeof v === "number") ?? true,
  ).toBe(true);
});

test("Spreadsheet: a click on another field keeps the focus there", async () => {
  const other = document.createElement("input");
  document.body.append(other);
  const w = mount(BlessSpreadsheet, { props: { modelValue: [["x"]] }, attachTo: document.body });
  await w.find("[data-cell='0:0']").trigger("dblclick");
  await nextTick();
  other.focus();
  await nextTick();
  await nextTick();
  expect(document.activeElement).toBe(other);
});

test("ChatHistory: an input method can confirm a word in the name", async () => {
  const w = mount(BlessChatHistory, {
    props: { chats: [{ id: "1", title: "Old", time: "2026-01-01" }] },
    attachTo: document.body,
  });
  const rename = w
    .findAll("button")
    .find((b) => /Rename/.test(b.attributes("aria-label") ?? b.text()));
  await rename!.trigger("click");
  await w.find(".bless-chats__edit").trigger("keydown", { key: "Enter", isComposing: true });
  expect(w.find(".bless-chats__edit").exists()).toBe(true);
});

test("InputTags: what a screen reader hears comes from labels", async () => {
  const w = mount(BlessInputTags, {
    props: { labels: { added: (t: string) => `+${t}`, removed: (t: string) => `-${t}` } },
  });
  await w.find(".bless-tags__input").setValue("anime");
  await w.find(".bless-tags__input").trigger("keydown", { key: "Enter" });
  expect(w.find(".bless-tags__live").text()).toBe("+anime");
  await w.find(".bless-tags__input").trigger("keydown", { key: "Backspace" });
  expect(w.find(".bless-tags__live").text()).toBe("-anime");
});

test("QueryBuilder: a number field is not written again while a person types", async () => {
  const w = mount(
    {
      components: { BlessQueryBuilder },
      data: () => ({
        fields: [{ name: "n", label: "N", type: "number" }],
        q: { match: "all", rules: [{ field: "n", op: "eq", value: "" }] },
      }),
      template: `<BlessQueryBuilder v-model="q" :fields />`,
    },
    { attachTo: document.body },
  );
  const el = w.find<HTMLInputElement>("input[type=number]").element;
  el.focus();
  const { set, get } = Object.getOwnPropertyDescriptor(HTMLInputElement.prototype, "value")!;
  const writes: string[] = [];
  set!.call(el, "1");
  Object.defineProperty(el, "value", {
    configurable: true,
    get: () => get!.call(el),
    set: (v) => (writes.push(v), set!.call(el, v)),
  });
  el.dispatchEvent(new Event("input"));
  await nextTick();
  expect(writes).toEqual([]);
  expect(w.findComponent(BlessQueryBuilder).props("modelValue")!.rules[0]).toMatchObject({
    value: "1",
  });
});

test("niceTicks: the loop ends when the ends are in the wrong order", () => {
  expect(niceTicks(0, -1, 4)).toEqual(niceTicks(-1, 0, 4));
  expect(niceTicks(1e17, 1e17 + 16).length).toBeLessThan(10);
});

test("Questionnaire: an empty list renders nothing, and the questions can come later", async () => {
  const w = mount(BlessQuestionnaire, { props: { questions: [] } });
  expect(w.find("form").exists()).toBe(false);
  await w.setProps({ questions: [{ name: "a", title: "Who?", type: "freeform" }] });
  expect(w.find("legend").text()).toBe("Who?");
});
