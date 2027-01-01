import { fireEvent, render } from "@testing-library/svelte";
import { describe, expect, it } from "vitest";
import { blessExpressions, defaults, resolveScope } from "../runes/useExpression.svelte";
import BlessAlert from "./BlessAlert.svelte";
import BlessButton from "./BlessButton.svelte";
import BlessForm from "./BlessForm.svelte";
import BlessField from "./BlessField.svelte";
import BlessInput from "./BlessInput.svelte";
import BlessTextarea from "./BlessTextarea.svelte";
import BlessSelect from "./BlessSelect.svelte";
import BlessCheckbox from "./BlessCheckbox.svelte";
import BlessRadio from "./BlessRadio.svelte";
import BlessRadioGroup from "./BlessRadioGroup.svelte";
import BlessSwitch from "./BlessSwitch.svelte";
import BlessModal from "./BlessModal.svelte";
import BlessLightbox from "./BlessLightbox.svelte";
import BlessCopyButton from "./BlessCopyButton.svelte";
import BlessSheet from "./BlessSheet.svelte";
import BlessDrawer from "./BlessDrawer.svelte";
import BlessAlertDialog from "./BlessAlertDialog.svelte";
import BlessActionSheet from "./BlessActionSheet.svelte";
import BlessPopover from "./BlessPopover.svelte";
import BlessTooltip from "./BlessTooltip.svelte";
import BlessDropdownMenu from "./BlessDropdownMenu.svelte";
import BlessContextMenu from "./BlessContextMenu.svelte";
import BlessMenubar from "./BlessMenubar.svelte";
import BlessNavigationMenu from "./BlessNavigationMenu.svelte";
import BlessTabs from "./BlessTabs.svelte";
import BlessBreadcrumb from "./BlessBreadcrumb.svelte";
import BlessPageNav from "./BlessPageNav.svelte";
import BlessBottomTabs from "./BlessBottomTabs.svelte";
import BlessSidebarNav from "./BlessSidebarNav.svelte";
import BlessTable from "./BlessTable.svelte";
import BlessTreeTable from "./BlessTreeTable.svelte";
import BlessDataTable from "./BlessDataTable.svelte";
import BlessDataView from "./BlessDataView.svelte";
import BlessComparisonTable from "./BlessComparisonTable.svelte";
import BlessList from "./BlessList.svelte";
import BlessListItem from "./BlessListItem.svelte";
import BlessChart from "./BlessChart.svelte";
import BlessHeatmapCalendar from "./BlessHeatmapCalendar.svelte";
import BlessStat from "./BlessStat.svelte";
import BlessPagination from "./BlessPagination.svelte";
import BlessTimeline from "./BlessTimeline.svelte";
import BlessBarChart from "./BlessBarChart.svelte";
import BlessLineChart from "./BlessLineChart.svelte";
import BlessBumpChart from "./BlessBumpChart.svelte";
import BlessStreamgraph from "./BlessStreamgraph.svelte";
import BlessDonutChart from "./BlessDonutChart.svelte";
import BlessLollipop from "./BlessLollipop.svelte";
import BlessRangeChart from "./BlessRangeChart.svelte";
import BlessRoseChart from "./BlessRoseChart.svelte";
import BlessSlopeChart from "./BlessSlopeChart.svelte";
import BlessTreemap from "./BlessTreemap.svelte";
import BlessCandlestick from "./BlessCandlestick.svelte";
import BlessPareto from "./BlessPareto.svelte";
import BlessBeeswarm from "./BlessBeeswarm.svelte";
import BlessDumbbell from "./BlessDumbbell.svelte";
import BlessPyramid from "./BlessPyramid.svelte";
import BlessSunburst from "./BlessSunburst.svelte";
import BlessRadar from "./BlessRadar.svelte";
import BlessBoxPlot from "./BlessBoxPlot.svelte";
import BlessScatterChart from "./BlessScatterChart.svelte";
import BlessHeatmap from "./BlessHeatmap.svelte";
import BlessHistogram from "./BlessHistogram.svelte";
import BlessControlChart from "./BlessControlChart.svelte";
import BlessWaterfallChart from "./BlessWaterfallChart.svelte";
import BlessBulletChart from "./BlessBulletChart.svelte";
import BlessParallelCoordinates from "./BlessParallelCoordinates.svelte";
import BlessSankey from "./BlessSankey.svelte";
import BlessChordDiagram from "./BlessChordDiagram.svelte";
import BlessFunnel from "./BlessFunnel.svelte";
import BlessGantt from "./BlessGantt.svelte";
import BlessGauge from "./BlessGauge.svelte";
import BlessMeterGroup from "./BlessMeterGroup.svelte";
import BlessEmpty from "./BlessEmpty.svelte";
import BlessToggle from "./BlessToggle.svelte";
import BlessStack from "./BlessStack.svelte";
import BlessBanner from "./BlessBanner.svelte";
import BlessAccordion from "./BlessAccordion.svelte";
import BlessAccordionItem from "./BlessAccordionItem.svelte";
import BlessSkeleton from "./BlessSkeleton.svelte";
import BlessText from "./BlessText.svelte";
import BlessBadge from "./BlessBadge.svelte";
import BlessSkew from "./BlessSkew.svelte";
import BlessNodeGraph from "./BlessNodeGraph.svelte";
import BlessCoachmark from "./BlessCoachmark.svelte";
import BlessMention from "./BlessMention.svelte";
import BlessUploader from "./BlessUploader.svelte";
import BlessPasswordInput from "./BlessPasswordInput.svelte";
import BlessCard from "./BlessCard.svelte";

describe("Expression choices", () => {
  it("inherits each value independently without changing the parent", () => {
    const app = resolveScope(defaults, { expression: "narration", expressionMotion: false });
    const section = resolveScope(app, { expression: "composition" });
    expect(resolveScope(section, { expressionMotion: true })).toEqual({
      expression: "composition",
      expressionMotion: true,
    });
    expect(resolveScope(section, { expression: "dialogue" })).toEqual({
      expression: "dialogue",
      expressionMotion: false,
    });
    expect(resolveScope(app, {})).toEqual({ expression: "narration", expressionMotion: false });
    expect(defaults).toEqual({ expression: "continuity", expressionMotion: true });
  });

  const props = { expressionMotion: false };
  const cases = {
    BlessForm: () => render(BlessForm, { props }),
    BlessField: () => render(BlessField, { props }),
    BlessInput: () => render(BlessInput, { props }),
    BlessTextarea: () => render(BlessTextarea, { props }),
    BlessSelect: () => render(BlessSelect, { props: { ...props, options: [] } }),
    BlessCheckbox: () => render(BlessCheckbox, { props }),
    BlessRadio: () => render(BlessRadio, { props: { ...props, value: "choice" } }),
    BlessRadioGroup: () => render(BlessRadioGroup, { props }),
    BlessSwitch: () => render(BlessSwitch, { props }),
    BlessModal: () => render(BlessModal, { props }),
    BlessSheet: () => render(BlessSheet, { props }),
    BlessDrawer: () => render(BlessDrawer, { props }),
    BlessAlertDialog: () => render(BlessAlertDialog, { props: { ...props, title: "Send?" } }),
    BlessActionSheet: () => render(BlessActionSheet, { props: { ...props, actions: [] } }),
    BlessPopover: () => render(BlessPopover, { props }),
    BlessTooltip: () => render(BlessTooltip, { props }),
    BlessDropdownMenu: () => render(BlessDropdownMenu, { props: { ...props, items: [] } }),
    BlessContextMenu: () => render(BlessContextMenu, { props: { ...props, items: [] } }),
    BlessMenubar: () => render(BlessMenubar, { props }),
    BlessNavigationMenu: () => render(BlessNavigationMenu, { props: { ...props, items: [] } }),
    BlessTabs: () =>
      render(BlessTabs, { props: { ...props, tabs: [{ value: "one", label: "One" }] } }),
    BlessBreadcrumb: () => render(BlessBreadcrumb, { props: { ...props, items: [] } }),
    BlessPageNav: () =>
      render(BlessPageNav, { props: { ...props, next: { label: "Next", href: "/next" } } }),
    BlessBottomTabs: () => render(BlessBottomTabs, { props: { ...props, items: [] } }),
    BlessSidebarNav: () => render(BlessSidebarNav, { props: { ...props, items: [] } }),
    BlessTable: () => render(BlessTable, { props: { ...props, columns: [], rows: [] } }),
    BlessTreeTable: () =>
      render(BlessTreeTable, {
        props: { ...props, columns: [], rows: [{ id: "1" }], rowKey: "id" },
      }),
    BlessDataTable: () =>
      render(BlessDataTable, {
        props: { ...props, columns: [], rows: [{ id: "1" }], rowKey: "id" },
      }),
    BlessDataView: () => render(BlessDataView, { props: { ...props, items: [] } }),
    BlessComparisonTable: () =>
      render(BlessComparisonTable, { props: { ...props, plans: [], rows: [] } }),
    BlessList: () => render(BlessList, { props: { ...props } }),
    BlessListItem: () => render(BlessListItem, { props: { ...props } }),
    BlessChart: () => render(BlessChart, { props: { ...props } }),
    BlessHeatmapCalendar: () => render(BlessHeatmapCalendar, { props: { ...props } }),
    BlessStat: () => render(BlessStat, { props: { ...props, label: "Hours", value: 9 } }),
    BlessPagination: () => render(BlessPagination, { props: { ...props, total: 10 } }),
    BlessTimeline: () => render(BlessTimeline, { props: { ...props, items: [] } }),
    BlessBarChart: () =>
      render(BlessBarChart, { props: { ...props, data: [], x: "day", series: [] } }),
    BlessLineChart: () =>
      render(BlessLineChart, { props: { ...props, data: [], x: "day", series: [] } }),
    BlessBumpChart: () =>
      render(BlessBumpChart, { props: { ...props, data: [], x: "day", series: [] } }),
    BlessStreamgraph: () =>
      render(BlessStreamgraph, { props: { ...props, data: [], x: "day", series: [] } }),
    BlessDonutChart: () => render(BlessDonutChart, { props: { ...props, data: [] } }),
    BlessLollipop: () => render(BlessLollipop, { props: { ...props, data: [] } }),
    BlessRangeChart: () => render(BlessRangeChart, { props: { ...props, data: [] } }),
    BlessRoseChart: () => render(BlessRoseChart, { props: { ...props, data: [] } }),
    BlessSlopeChart: () => render(BlessSlopeChart, { props: { ...props, data: [] } }),
    BlessTreemap: () => render(BlessTreemap, { props: { ...props, data: [] } }),
    BlessCandlestick: () => render(BlessCandlestick, { props: { ...props, data: [] } }),
    BlessPareto: () => render(BlessPareto, { props: { ...props, data: [] } }),
    BlessBeeswarm: () => render(BlessBeeswarm, { props: { ...props, data: [] } }),
    BlessDumbbell: () => render(BlessDumbbell, { props: { ...props, data: [] } }),
    BlessPyramid: () => render(BlessPyramid, { props: { ...props, data: [] } }),
    BlessSunburst: () => render(BlessSunburst, { props: { ...props, data: [] } }),
    BlessRadar: () => render(BlessRadar, { props: { ...props, axes: [], series: [] } }),
    BlessBoxPlot: () => render(BlessBoxPlot, { props: { ...props, groups: [] } }),
    BlessScatterChart: () => render(BlessScatterChart, { props: { ...props, points: [] } }),
    BlessHeatmap: () =>
      render(BlessHeatmap, { props: { ...props, rows: [], columns: [], values: [] } }),
    BlessHistogram: () => render(BlessHistogram, { props: { ...props, values: [1, 2, 3] } }),
    BlessControlChart: () => render(BlessControlChart, { props: { ...props, values: [1, 2, 3] } }),
    BlessWaterfallChart: () => render(BlessWaterfallChart, { props: { ...props, steps: [] } }),
    BlessBulletChart: () =>
      render(BlessBulletChart, { props: { ...props, label: "hours", value: 3 } }),
    BlessParallelCoordinates: () =>
      render(BlessParallelCoordinates, { props: { ...props, data: [], name: "day", axes: [] } }),
    BlessSankey: () => render(BlessSankey, { props: { ...props, links: [] } }),
    BlessChordDiagram: () =>
      render(BlessChordDiagram, { props: { ...props, groups: [], matrix: [] } }),
    BlessFunnel: () => render(BlessFunnel, { props: { ...props, stages: [] } }),
    BlessGantt: () => render(BlessGantt, { props: { ...props, tasks: [] } }),
    BlessGauge: () => render(BlessGauge, { props: { ...props, value: 5 } }),
    BlessMeterGroup: () => render(BlessMeterGroup, { props: { ...props, segments: [] } }),
    BlessEmpty: () => render(BlessEmpty, { props }),
    BlessToggle: () => render(BlessToggle, { props }),
    BlessStack: () => render(BlessStack, { props }),
    BlessBanner: () => render(BlessBanner, { props }),
    BlessAccordion: () => render(BlessAccordion, { props }),
    BlessAccordionItem: () => render(BlessAccordionItem, { props }),
    BlessSkeleton: () => render(BlessSkeleton, { props }),
    BlessText: () => render(BlessText, { props }),
    BlessBadge: () => render(BlessBadge, { props }),
    BlessSkew: () => render(BlessSkew, { props }),
    BlessPasswordInput: () => render(BlessPasswordInput, { props }),
    BlessCard: () => render(BlessCard, { props }),
    BlessButton: () => render(BlessButton, { props }),
    BlessAlert: () => render(BlessAlert, { props }),
  };
  for (const [name, mount] of Object.entries(cases)) {
    it(`updates ${name} in place and consumes both Expression props`, async () => {
      const { container, rerender } = mount();
      const selector = "[data-bless-expression]";
      const root = container.querySelector(selector)!;
      expect(root.getAttribute("data-bless-expression")).toBe("continuity");
      expect(root.getAttribute("data-expression-motion")).toBe("off");
      for (const expression of blessExpressions) {
        await rerender({ expression, expressionMotion: true });
        expect(container.querySelector(selector)).toBe(root);
        expect(root.getAttribute("data-bless-expression")).toBe(expression);
        expect(root.getAttribute("data-expression-motion")).toBe("on");
        expect(root.hasAttribute("expression")).toBe(false);
        expect(root.hasAttribute("expressionmotion")).toBe(false);
      }
    });
  }
});

it("puts the local Expression and motion setting on the viewer itself", async () => {
  const { container, rerender } = render(BlessLightbox, {
    items: [{ src: "/photo.jpg" }],
    expression: "dialogue",
    expressionMotion: false,
  });
  const panel = container.querySelector(".bless-modal__panel")!;
  expect(panel.getAttribute("data-bless-expression")).toBe("dialogue");
  expect(panel.getAttribute("data-expression-motion")).toBe("off");
  await rerender({ expression: "narration", expressionMotion: true });
  expect(panel.getAttribute("data-bless-expression")).toBe("narration");
  expect(panel.getAttribute("data-expression-motion")).toBe("on");
  expect(container.querySelector(".bless-lightbox__root[data-bless-frame]")).toBeNull();
});

it("gives a copy action one frame on the button", async () => {
  const { container, getByRole, rerender } = render(BlessCopyButton, {
    value: "chapter",
    expression: "composition",
    expressionMotion: false,
  });
  const button = getByRole("button");
  expect(container.querySelectorAll("[data-bless-frame]")).toHaveLength(1);
  expect(button.getAttribute("data-bless-expression")).toBe("composition");
  expect(button.getAttribute("data-expression-motion")).toBe("off");
  await rerender({ expression: "continuity", expressionMotion: true });
  expect(button.getAttribute("data-bless-expression")).toBe("continuity");
  expect(button.getAttribute("data-expression-motion")).toBe("on");
});

it("keeps one local treatment on the editor, canvas or file control", async () => {
  const props = { expression: "dialogue", expressionMotion: false } as const;
  const cases = [
    render(BlessMention, { ...props, options: [] }),
    render(BlessNodeGraph, props),
    render(BlessUploader, props),
    render(BlessPasswordInput, props),
  ];
  for (const { container, rerender } of cases) {
    const wrapper = container.firstElementChild!;
    expect(wrapper.hasAttribute("data-bless-frame")).toBe(false);
    const control = wrapper.querySelector("[data-bless-expression]")!;
    expect(control.getAttribute("data-bless-expression")).toBe("dialogue");
    expect(control.getAttribute("data-expression-motion")).toBe("off");
    await rerender({ expression: "composition", expressionMotion: true });
    expect(control.getAttribute("data-bless-expression")).toBe("composition");
    expect(control.getAttribute("data-expression-motion")).toBe("on");
  }
});

it("frames the new information only while the coachmark is open", async () => {
  const { container, getByRole } = render(BlessCoachmark, {
    text: "Export from here",
    expression: "dialogue",
    expressionMotion: false,
  });
  expect(container.querySelector("[data-bless-frame]")).toBeNull();
  await fireEvent.click(getByRole("button"));
  const hint = getByRole("status");
  expect(hint.getAttribute("data-bless-expression")).toBe("dialogue");
  expect(hint.getAttribute("data-expression-motion")).toBe("off");
  await fireEvent.click(getByRole("button", { name: "Got it" }));
  expect(container.querySelector("[data-bless-frame]")).toBeNull();
});
