// The groups of the components overview, with a one-line description of each component.
// Extra names (also) are components that share the page of the first one.
export interface Entry {
  name: string;
  slug: string;
  text: string;
  also?: string[];
}
export const groups: { title: string; items: Entry[] }[] = [
  {
    title: "Primitives",
    items: [
      {
        name: "BlessCircularProgress",
        slug: "circular-progress",
        text: "Track progress in a ring while a task runs",
      },
      {
        name: "BlessLoadingBar",
        slug: "loading-bar",
        text: "Show that a new page is loading",
      },
      {
        name: "BlessSlideTransition",
        slug: "slide-transition",
        text: "Reveal or hide a section as its height changes",
      },
      {
        name: "BlessClientOnly",
        slug: "client-only",
        text: "Defer browser features until the page mounts",
      },
      {
        name: "BlessChip",
        slug: "chip",
        text: "Remove a selected item from a set",
      },
      {
        name: "BlessTagCloud",
        slug: "tag-cloud",
        text: "Compare the relative weight of tags",
      },
      {
        name: "BlessMeterGroup",
        slug: "meter-group",
        text: "See which categories consume a shared allowance",
      },
      {
        name: "BlessConnectionStatus",
        slug: "connection-status",
        text: "Tell whether the connection has returned",
      },
      {
        name: "BlessBlockUI",
        slug: "block-ui",
        text: "Pause interaction with a region during a request",
      },
      {
        name: "BlessWatermarkOverlay",
        slug: "watermark-overlay",
        text: "Mark a document with a repeating watermark",
      },
      {
        name: "BlessMockup",
        slug: "mockup",
        text: "Frame a preview as a browser or device",
      },
      {
        name: "BlessIndicator",
        slug: "indicator",
        text: "Attach a count or status to another element",
      },
      {
        name: "BlessTimeline",
        slug: "timeline",
        text: "Follow events in chronological order",
      },
      {
        name: "BlessChangelog",
        slug: "changelog",
        text: "Find what changed between releases",
      },
      {
        name: "BlessSwap",
        slug: "swap",
        text: "Switch between two states using icons",
      },
      {
        name: "BlessSkew",
        slug: "skew",
        text: "Give a label or panel a slanted edge",
      },
      {
        name: "BlessButton",
        slug: "button",
        text: "Mark a chapter as read and undo the change",
      },
      {
        name: "BlessBadge",
        slug: "badge",
        text: "Label a status or count in a small space",
      },
      {
        name: "BlessDash",
        slug: "dash",
        text: "Separate two short pieces of text",
      },
      {
        name: "BlessSeparator",
        slug: "separator",
        text: "Mark the boundary between sections",
      },
      {
        name: "BlessIcon",
        slug: "icon",
        text: "Add a recognizable symbol to an action",
      },
      {
        name: "BlessText",
        slug: "text",
        text: "Set the emphasis and size of a line of text",
      },
      {
        name: "BlessLink",
        slug: "link",
        text: "Take readers to another destination",
      },
      {
        name: "BlessKbd",
        slug: "kbd",
        text: "Show which keys activate a shortcut",
      },
      {
        name: "BlessHighlight",
        slug: "highlight",
        text: "Find matching words in a passage",
      },
      {
        name: "BlessReadMore",
        slug: "read-more",
        text: "Reveal the rest of a long passage in place",
      },
      {
        name: "BlessSpoiler",
        slug: "spoiler",
        text: "Let readers decide when to reveal a spoiler",
      },
      {
        name: "BlessFootnotes",
        slug: "footnotes",
        text: "Follow a note and return to its reference",
        also: ["BlessFootnoteRef"],
      },
      {
        name: "BlessGlossary",
        slug: "glossary",
        text: "Look up a term while reading",
      },
      {
        name: "BlessRelativeTime",
        slug: "relative-time",
        text: "See how long ago an event happened",
      },
      {
        name: "BlessThemeToggle",
        slug: "theme-toggle",
        text: "Switch the page between light and dark",
      },
      {
        name: "BlessLanguageSwitcher",
        slug: "language-switcher",
        text: "Choose a language for the interface",
      },
      {
        name: "BlessPaletteToggle",
        slug: "palette-toggle",
        text: "Try another color palette",
      },
      {
        name: "BlessWatermark",
        slug: "watermark",
        text: "Place a large background word behind a section",
      },
      {
        name: "BlessEyecatch",
        slug: "eyecatch",
        text: "Introduce the next section with a title card",
      },
      {
        name: "BlessNovelBox",
        slug: "novel-box",
        text: "Give a character a line of dialogue",
      },
      {
        name: "BlessSpinner",
        slug: "spinner",
        text: "Show that work is still in progress",
      },
      {
        name: "BlessEmpty",
        slug: "empty",
        text: "Explain why there is nothing to display",
      },
      {
        name: "BlessButtonGroup",
        slug: "button-group",
        text: "Keep related actions together",
      },
      {
        name: "BlessItem",
        slug: "item",
        text: "Line up a label with its supporting details",
      },
      {
        name: "BlessAvatar",
        slug: "avatar",
        text: "Identify someone by portrait or initials",
      },
      {
        name: "BlessAvatarGroup",
        slug: "avatar-group",
        text: "See who belongs to a group",
      },
      {
        name: "BlessSkeleton",
        slug: "skeleton",
        text: "Reserve space for content while it loads",
      },
      {
        name: "BlessAspectRatio",
        slug: "aspect-ratio",
        text: "Keep a preview in proportion as it resizes",
      },
      {
        name: "BlessProgress",
        slug: "progress",
        text: "Track how much of a task is complete",
      },
      {
        name: "BlessAlert",
        slug: "alert",
        text: "Dismiss the release notice and bring it back",
      },
      {
        name: "BlessBanner",
        slug: "banner",
        text: "Announce a change across the page",
      },
      {
        name: "BlessConsentBanner",
        slug: "consent-banner",
        text: "Choose whether to allow optional cookies",
      },
      {
        name: "BlessNotificationPrefs",
        slug: "notification-prefs",
        text: "Choose how to receive notifications",
      },
      {
        name: "BlessCopyButton",
        slug: "copy-button",
        text: "Copy a value and check the response",
      },
    ],
  },
  {
    title: "Forms",
    items: [
      {
        name: "BlessRange",
        slug: "range",
        text: "Set the lower and upper limits of a range",
      },
      {
        name: "BlessTimePicker",
        slug: "time-picker",
        text: "Choose a time of day",
      },
      {
        name: "BlessSlotPicker",
        slug: "slot-picker",
        text: "Find an available appointment slot",
      },
      {
        name: "BlessSeatPicker",
        slug: "seat-picker",
        text: "Choose seats from a seating plan",
      },
      {
        name: "BlessTicket",
        slug: "ticket",
        text: "Check admission details on a ticket",
      },
      { name: "BlessRsvp", slug: "rsvp", text: "Reply to an invitation" },
      {
        name: "BlessCountdownBanner",
        slug: "countdown-banner",
        text: "See how much time remains before an event",
      },
      {
        name: "BlessAvailabilityGrid",
        slug: "availability-grid",
        text: "Mark the hours you can attend",
      },
      {
        name: "BlessDateTimePicker",
        slug: "date-time-picker",
        text: "Schedule a date and time together",
      },
      {
        name: "BlessCronInput",
        slug: "cron-input",
        text: "Describe when a scheduled job should run",
      },
      {
        name: "BlessRecurrencePicker",
        slug: "recurrence-picker",
        text: "Choose how often an event repeats",
      },
      {
        name: "BlessOpeningHours",
        slug: "opening-hours",
        text: "Check when a location opens and closes",
      },
      {
        name: "BlessHabitTracker",
        slug: "habit-tracker",
        text: "Track a habit across days",
      },
      {
        name: "BlessQuotaUsage",
        slug: "quota-usage",
        text: "Check how much of a quota remains",
      },
      {
        name: "BlessKeyValueEditor",
        slug: "key-value-editor",
        text: "Edit a set of names and values",
      },
      {
        name: "BlessQueryBuilder",
        slug: "query-builder",
        text: "Combine conditions to narrow a query",
      },
      {
        name: "BlessRuleBuilder",
        slug: "rule-builder",
        text: "Define when a rule takes effect",
      },
      {
        name: "BlessFilterBar",
        slug: "filter-bar",
        text: "Apply filters and remove them one at a time",
      },
      {
        name: "BlessFacetFilter",
        slug: "facet-filter",
        text: "Narrow results by category and count",
      },
      {
        name: "BlessStoreLocator",
        slug: "store-locator",
        text: "Find a nearby branch",
      },
      {
        name: "BlessDeliveryPicker",
        slug: "delivery-picker",
        text: "Choose how an order should arrive",
      },
      {
        name: "BlessOrderHistory",
        slug: "order-history",
        text: "Look up past purchases",
      },
      {
        name: "BlessReturnRequest",
        slug: "return-request",
        text: "Choose which items to return and why",
      },
      {
        name: "BlessEmojiPicker",
        slug: "emoji-picker",
        text: "Add an emoji to a message",
      },
      {
        name: "BlessUploader",
        slug: "uploader",
        text: "Select files and follow their upload progress",
      },
      {
        name: "BlessCascadeSelect",
        slug: "cascade-select",
        text: "Follow a choice through successive lists",
      },
      {
        name: "BlessTreeSelect",
        slug: "tree-select",
        text: "Pick an entry from a hierarchy",
      },
      {
        name: "BlessInputNumber",
        slug: "input-number",
        text: "Enter a number or adjust it in steps",
      },
      {
        name: "BlessPasswordInput",
        slug: "password-input",
        text: "Check a password before submitting it",
      },
      {
        name: "BlessApiKeyField",
        slug: "api-key-field",
        text: "Reveal or copy a masked key",
      },
      {
        name: "BlessPermissionMatrix",
        slug: "permission-matrix",
        text: "Compare what each role can do",
      },
      {
        name: "BlessFeatureFlags",
        slug: "feature-flags",
        text: "See which features are enabled",
      },
      {
        name: "BlessIncidentTimeline",
        slug: "incident-timeline",
        text: "Trace an incident from detection to resolution",
      },
      {
        name: "BlessSystemStatus",
        slug: "system-status",
        text: "Check which services are available",
      },
      {
        name: "BlessWebhookLog",
        slug: "webhook-log",
        text: "Inspect the outcome of a webhook delivery",
      },
      {
        name: "BlessInputTags",
        slug: "input-tags",
        text: "Enter several values as removable tags",
      },
      {
        name: "BlessFloatLabel",
        slug: "float-label",
        text: "Keep a field label visible while typing",
      },
      {
        name: "BlessFieldset",
        slug: "fieldset",
        text: "Group related fields under one legend",
      },
      {
        name: "BlessInplace",
        slug: "inplace",
        text: "Edit a value where it appears",
      },
      {
        name: "BlessCompare",
        slug: "compare",
        text: "Compare two views of the same subject",
      },
      {
        name: "BlessEditor",
        slug: "editor",
        text: "Format text in a rich text editor",
      },
      {
        name: "BlessKnob",
        slug: "knob",
        text: "Turn a dial to change a value",
      },
      {
        name: "BlessSignaturePad",
        slug: "signature-pad",
        text: "Draw a signature and start again",
      },
      {
        name: "BlessInputMask",
        slug: "input-mask",
        text: "Guide entry with a fixed text pattern",
      },
      {
        name: "BlessCardInput",
        slug: "card-input",
        text: "Enter payment card details",
      },
      {
        name: "BlessDurationInput",
        slug: "duration-input",
        text: "Set an amount of elapsed time",
      },
      {
        name: "BlessPhoneInput",
        slug: "phone-input",
        text: "Enter a phone number with its calling code",
      },
      {
        name: "BlessAddressFields",
        slug: "address-fields",
        text: "Collect the parts of a postal address",
      },
      {
        name: "BlessPresetRange",
        slug: "preset-range",
        text: "Choose a common date range",
      },
      {
        name: "BlessOrderList",
        slug: "order-list",
        text: "Reorder items in a list",
      },
      {
        name: "BlessCountUp",
        slug: "count-up",
        text: "Watch a number reach its new value",
      },
      {
        name: "BlessTimer",
        slug: "timer",
        text: "Track elapsed or remaining time",
      },
      {
        name: "BlessGauge",
        slug: "gauge",
        text: "Read a value against a scale",
      },
      {
        name: "BlessGantt",
        slug: "gantt",
        text: "Compare task dates on a project timeline",
      },
      {
        name: "BlessShortcutRecorder",
        slug: "shortcut-recorder",
        text: "Record a key combination for an action",
      },
      {
        name: "BlessShortcutSheet",
        slug: "shortcut-sheet",
        text: "Find the keyboard shortcut for a command",
      },
      {
        name: "BlessDiff",
        slug: "diff",
        text: "Review additions and deletions",
      },
      {
        name: "BlessCodeBlock",
        slug: "code-block",
        text: "Read and copy a code sample",
      },
      {
        name: "BlessCodeTabs",
        slug: "code-tabs",
        text: "Compare implementations in several languages",
      },
      {
        name: "BlessGherkin",
        slug: "gherkin",
        text: "Describe a scenario and its expected outcome",
      },
      {
        name: "BlessMarkdown",
        slug: "markdown",
        text: "Read formatted Markdown",
      },
      {
        name: "BlessMarkdownPreview",
        slug: "markdown-preview",
        text: "Compare Markdown with its rendered preview",
      },
      {
        name: "BlessArticleHeader",
        slug: "article-header",
        text: "Introduce a story and credit its author",
      },
      {
        name: "BlessShareBar",
        slug: "share-bar",
        text: "Share an article with another reader",
      },
      {
        name: "BlessRelatedArticles",
        slug: "related-articles",
        text: "Choose what to read next",
      },
      {
        name: "BlessMarquee",
        slug: "marquee",
        text: "Follow a moving line of announcements",
      },
      {
        name: "BlessMasonry",
        slug: "masonry",
        text: "Arrange cards of different heights",
      },
      {
        name: "BlessSplitView",
        slug: "split-view",
        text: "Compare two panes side by side",
      },
      {
        name: "BlessRadialMenu",
        slug: "radial-menu",
        text: "Choose a command around a central point",
      },
      {
        name: "BlessLoupe",
        slug: "loupe",
        text: "Inspect part of an image up close",
      },
      {
        name: "BlessSliderCaptcha",
        slug: "slider-captcha",
        text: "Complete a sliding verification challenge",
      },
      {
        name: "BlessSwipeDeck",
        slug: "swipe-deck",
        text: "Move through a deck one card at a time",
      },
      {
        name: "BlessHotspots",
        slug: "hotspots",
        text: "Explore points of interest on an image",
      },
      {
        name: "BlessCropper",
        slug: "cropper",
        text: "Choose the part of an image to keep",
      },
      {
        name: "BlessKanban",
        slug: "kanban",
        text: "Move a task to the next stage",
      },
      {
        name: "BlessStickyBoard",
        slug: "sticky-board",
        text: "Arrange notes on a shared board",
      },
      {
        name: "BlessTaskList",
        slug: "task-list",
        text: "Mark tasks as complete",
      },
      {
        name: "BlessApprovalFlow",
        slug: "approval-flow",
        text: "Review the episode as Ana and see who signs off next",
      },
      {
        name: "BlessVersionHistory",
        slug: "version-history",
        text: "Find an earlier revision",
      },
      {
        name: "BlessMention",
        slug: "mention",
        text: "Mention someone while composing a message",
      },
      {
        name: "BlessHeatmapCalendar",
        slug: "heatmap-calendar",
        text: "Compare activity across dates",
      },
      {
        name: "BlessUptimeBar",
        slug: "uptime-bar",
        text: "Spot interruptions in service",
      },
      {
        name: "BlessSortable",
        slug: "sortable",
        text: "Put a collection in a new order",
      },
      {
        name: "BlessPickList",
        slug: "pick-list",
        text: "Move selected items between two lists",
      },
      { name: "BlessRating", slug: "rating", text: "Choose a rating" },
      {
        name: "BlessFileInput",
        slug: "file-input",
        text: "Attach a file to a form",
      },
      {
        name: "BlessColorPicker",
        slug: "color-picker",
        text: "Choose a color precisely",
      },
      {
        name: "BlessColorSwatches",
        slug: "color-swatches",
        text: "Pick from a set of named colors",
      },
      {
        name: "BlessContrastChecker",
        slug: "contrast-checker",
        text: "Check whether text stands out from its background",
      },
      {
        name: "BlessPaletteViewer",
        slug: "palette-viewer",
        text: "Compare shades in a palette",
      },
      {
        name: "BlessIconPicker",
        slug: "icon-picker",
        text: "Choose a symbol for an action",
      },
      {
        name: "BlessTypeScale",
        slug: "type-scale",
        text: "Compare text sizes side by side",
      },
      {
        name: "BlessPasswordMeter",
        slug: "password-meter",
        text: "See how a password changes as you type",
      },
      {
        name: "BlessListbox",
        slug: "listbox",
        text: "Pick options from a visible list",
      },
      {
        name: "BlessLabel",
        slug: "label",
        text: "Give a field a visible name",
      },
      {
        name: "BlessInput",
        slug: "input",
        text: "Enter a short piece of text",
      },
      {
        name: "BlessInputGroup",
        slug: "input-group",
        text: "Pair input with a unit or action",
      },
      {
        name: "BlessTextarea",
        slug: "textarea",
        text: "Write a longer response",
      },
      {
        name: "BlessCheckbox",
        slug: "checkbox",
        text: "Select any number of independent options",
      },
      {
        name: "BlessRadioGroup",
        slug: "radio-group",
        text: "Choose one answer from a set",
        also: ["BlessRadio"],
      },
      { name: "BlessSwitch", slug: "switch", text: "Turn a setting on or off" },
      {
        name: "BlessSelect",
        slug: "select",
        text: "Choose one option from a menu",
      },
      {
        name: "BlessSlider",
        slug: "slider",
        text: "Adjust a value along a track",
      },
      {
        name: "BlessToggle",
        slug: "toggle",
        text: "Press again to undo a selection",
        also: ["BlessToggleGroup"],
      },
      {
        name: "BlessCombobox",
        slug: "combobox",
        text: "Type to narrow a list of choices",
      },
      {
        name: "BlessTimezonePicker",
        slug: "timezone-picker",
        text: "Choose the time zone for a meeting",
      },
      {
        name: "BlessDatePicker",
        slug: "date-picker",
        text: "Enter a date or choose one from a calendar",
      },
      {
        name: "BlessCalendar",
        slug: "calendar",
        text: "Find a day in a month",
      },
      {
        name: "BlessInputOTP",
        slug: "input-otp",
        text: "Enter a one-time verification code",
      },
      {
        name: "BlessPinPad",
        slug: "pin-pad",
        text: "Enter a PIN using a keypad",
      },
      {
        name: "BlessForm",
        slug: "form",
        text: "Validate related fields before submitting",
        also: ["BlessField"],
      },
      {
        name: "BlessNodeGraph",
        slug: "node-graph",
        text: "Trace connections between nodes",
      },
      {
        name: "BlessFormula",
        slug: "formula",
        text: "Check a calculation as you type",
      },
      {
        name: "BlessRangeCalendar",
        slug: "range-calendar",
        text: "Select a start and end date",
      },
      {
        name: "BlessScheduler",
        slug: "scheduler",
        text: "Plan time across resources",
      },
      {
        name: "BlessEventCalendar",
        slug: "event-calendar",
        text: "See which events fall on a date",
      },
    ],
  },
  {
    title: "Layout & navigation",
    items: [
      {
        name: "BlessTreeTable",
        slug: "tree-table",
        text: "Expand a row to inspect its children",
      },
      {
        name: "BlessOrgChart",
        slug: "org-chart",
        text: "Trace who reports to whom",
      },
      {
        name: "BlessToolbar",
        slug: "toolbar",
        text: "Keep editing commands within reach",
      },
      {
        name: "BlessSelectionToolbar",
        slug: "selection-toolbar",
        text: "Act on the current selection",
      },
      {
        name: "BlessBulkActionBar",
        slug: "bulk-action-bar",
        text: "Apply a change to several selected records",
      },
      {
        name: "BlessPanel",
        slug: "panel",
        text: "Keep a group of controls under one heading",
      },
      {
        name: "BlessStepper",
        slug: "stepper",
        text: "Move through a task one step at a time",
      },
      {
        name: "BlessSplitButton",
        slug: "split-button",
        text: "Run the main action or choose an alternative",
      },
      {
        name: "BlessDataView",
        slug: "data-view",
        text: "Compare a collection as a grid or a list",
      },
      {
        name: "BlessDeferredContent",
        slug: "deferred-content",
        text: "Wait to render content until it comes into view",
      },
      {
        name: "BlessBottomTabs",
        slug: "bottom-tabs",
        text: "Switch sections from the bottom of the screen",
      },
      {
        name: "BlessSpeedDial",
        slug: "speed-dial",
        text: "Reveal related shortcuts from a single button",
      },
      {
        name: "BlessVirtualScroller",
        slug: "virtual-scroller",
        text: "Scroll through a large list in a small viewport",
      },
      {
        name: "BlessSteps",
        slug: "steps",
        text: "Check which step comes next",
      },
      {
        name: "BlessContainer",
        slug: "container",
        text: "Limit the width of the reading column",
      },
      {
        name: "BlessStack",
        slug: "stack",
        text: "Space items evenly in a row or column",
      },
      {
        name: "BlessGrid",
        slug: "grid",
        text: "Arrange items in responsive columns",
      },
      {
        name: "BlessScrollTop",
        slug: "scroll-top",
        text: "Return to the top of a long page",
      },
      {
        name: "BlessReadingProgress",
        slug: "reading-progress",
        text: "Check how far you have read",
      },
      {
        name: "BlessAffix",
        slug: "affix",
        text: "Keep a control in view while scrolling",
      },
      {
        name: "BlessToc",
        slug: "toc",
        text: "Jump to a heading in a long document",
      },
      {
        name: "BlessTree",
        slug: "tree",
        text: "Explore a hierarchy one branch at a time",
      },
      {
        name: "BlessFileTree",
        slug: "file-tree",
        text: "Find a file inside nested folders",
      },
      {
        name: "BlessJsonViewer",
        slug: "json-viewer",
        text: "Inspect the values inside a JSON object",
      },
      {
        name: "BlessLogViewer",
        slug: "log-viewer",
        text: "Find an event in a stream of logs",
      },
      {
        name: "BlessTerminal",
        slug: "terminal",
        text: "Read command output in a terminal",
      },
      {
        name: "BlessApiEndpoint",
        slug: "api-endpoint",
        text: "Look up the method and path for a request",
      },
      {
        name: "BlessDeployList",
        slug: "deploy-list",
        text: "Check which deployment went live",
      },
      {
        name: "BlessCommitList",
        slug: "commit-list",
        text: "Find who changed a file and when",
      },
      {
        name: "BlessRequestInspector",
        slug: "request-inspector",
        text: "Compare a request with its response",
      },
      {
        name: "BlessMapPins",
        slug: "map-pins",
        text: "Locate several places on a map",
      },
      {
        name: "BlessRouteSteps",
        slug: "route-steps",
        text: "Follow a route one turn at a time",
      },
      {
        name: "BlessWeatherForecast",
        slug: "weather-forecast",
        text: "Check conditions for the next few days",
      },
      {
        name: "BlessMeasureConverter",
        slug: "measure-converter",
        text: "Convert a measurement to another unit",
      },
      {
        name: "BlessPlaceSearch",
        slug: "place-search",
        text: "Look up a place by name",
      },
      {
        name: "BlessSearchResult",
        slug: "search-result",
        text: "Preview a single match before opening it",
      },
      {
        name: "BlessSearchResults",
        slug: "search-results",
        text: "Browse matches for a search",
      },
      {
        name: "BlessAzIndex",
        slug: "az-index",
        text: "Jump to a name by its first letter",
      },
      {
        name: "BlessKnowledgeArticle",
        slug: "knowledge-article",
        text: "Find the steps to solve a support issue",
      },
      {
        name: "BlessSavedForm",
        slug: "saved-form",
        text: "Resume an unfinished form",
      },
      {
        name: "BlessCheckAnswers",
        slug: "check-answers",
        text: "Review answers before submitting",
      },
      {
        name: "BlessApplicationStatus",
        slug: "application-status",
        text: "Check how far an application has progressed",
      },
      {
        name: "BlessEligibilityCheck",
        slug: "eligibility-check",
        text: "Find out whether someone qualifies",
      },
      {
        name: "BlessDocumentChecklist",
        slug: "document-checklist",
        text: "See which documents are still missing",
      },
      {
        name: "BlessLogoCloud",
        slug: "logo-cloud",
        text: "Recognize participating organizations",
      },
      {
        name: "BlessFeatureGrid",
        slug: "feature-grid",
        text: "Compare the features of a product",
      },
      {
        name: "BlessTeamGrid",
        slug: "team-grid",
        text: "Find a team member and their role",
      },
      {
        name: "BlessContactForm",
        slug: "contact-form",
        text: "Send a message to the team",
      },
      {
        name: "BlessPortfolioGrid",
        slug: "portfolio-grid",
        text: "Browse examples of completed work",
      },
      {
        name: "BlessArtifactPanel",
        slug: "artifact-panel",
        text: "Inspect a generated result alongside a conversation",
      },
      {
        name: "BlessContextChips",
        slug: "context-chips",
        text: "See what context accompanies a prompt",
      },
      {
        name: "BlessRunTrace",
        slug: "run-trace",
        text: "Follow the steps of a run",
      },
      {
        name: "BlessPromptLibrary",
        slug: "prompt-library",
        text: "Choose a saved prompt to reuse",
      },
      {
        name: "BlessAnswerCompare",
        slug: "answer-compare",
        text: "Read two answers side by side",
      },
      {
        name: "BlessTokenCost",
        slug: "token-cost",
        text: "Estimate the cost of a model response",
      },
      {
        name: "BlessStage",
        slug: "stage",
        text: "Open the site menu and return to the page",
      },
      {
        name: "BlessSidebarNav",
        slug: "sidebar-nav",
        text: "Navigate between sections from a sidebar",
      },
      {
        name: "BlessNavigationMenu",
        slug: "navigation-menu",
        text: "Explore a site through its main menu",
      },
      {
        name: "BlessMenubar",
        slug: "menubar",
        text: "Find a command in an application menu",
      },
      {
        name: "BlessBreadcrumb",
        slug: "breadcrumb",
        text: "Follow the path back to a parent page",
      },
      {
        name: "BlessPagination",
        slug: "pagination",
        text: "Move between pages of results",
      },
      {
        name: "BlessPageNav",
        slug: "page-nav",
        text: "Continue to the next document",
      },
      {
        name: "BlessTabs",
        slug: "tabs",
        text: "Use the arrow keys to switch views in place",
      },
      {
        name: "BlessSection",
        slug: "section",
        text: "Give a section its own heading and content",
        also: ["BlessWatermark"],
      },
      {
        name: "BlessBackground",
        slug: "background",
        text: "Place a backdrop behind a section",
      },
      {
        name: "BlessCard",
        slug: "card",
        text: "Keep a subject and its actions together",
      },
      {
        name: "BlessList",
        slug: "list",
        text: "Scan a sequence of related items",
        also: ["BlessListItem"],
      },
      {
        name: "BlessCollapsible",
        slug: "collapsible",
        text: "Show or hide additional details",
      },
      {
        name: "BlessAccordion",
        slug: "accordion",
        text: "Expand a question to read its answer",
        also: ["BlessAccordionItem"],
      },
      {
        name: "BlessScrollArea",
        slug: "scroll-area",
        text: "Scroll one region independently",
      },
      {
        name: "BlessResizable",
        slug: "resizable",
        text: "Resize neighboring panes",
      },
      {
        name: "BlessTable",
        slug: "table",
        text: "Compare records across rows and columns",
      },
      {
        name: "BlessDataTable",
        slug: "data-table",
        text: "Find a record by sorting and filtering rows",
      },
      {
        name: "BlessSpreadsheet",
        slug: "spreadsheet",
        text: "Edit values across a grid of cells",
      },
      {
        name: "BlessInfiniteCanvas",
        slug: "infinite-canvas",
        text: "Pan and zoom across a workspace",
      },
      {
        name: "BlessDock",
        slug: "dock",
        text: "Keep frequently used actions together",
      },
    ],
  },
  {
    title: "Overlays",
    items: [
      {
        name: "BlessDialogHost",
        slug: "dialog-host",
        text: "Open a dialog from application code",
      },
      {
        name: "BlessConfirmPopup",
        slug: "confirm-popup",
        text: "Confirm a choice next to its trigger",
      },
      {
        name: "BlessTour",
        slug: "tour",
        text: "Follow a guided tour of the interface",
      },
      {
        name: "BlessModal",
        slug: "modal",
        text: "Finish a task and return to the page",
      },
      {
        name: "BlessAlertDialog",
        slug: "alert-dialog",
        text: "Answer an important question before continuing",
      },
      {
        name: "BlessSheet",
        slug: "sheet",
        text: "Open a panel from the edge of the screen",
      },
      {
        name: "BlessDrawer",
        slug: "drawer",
        text: "Reach a side panel without leaving the page",
      },
      {
        name: "BlessPopover",
        slug: "popover",
        text: "Show details beside the control that opened them",
      },
      {
        name: "BlessTooltip",
        slug: "tooltip",
        text: "Get a short explanation on hover or focus",
      },
      {
        name: "BlessHoverCard",
        slug: "hover-card",
        text: "Preview a linked subject before following it",
      },
      {
        name: "BlessDropdownMenu",
        slug: "dropdown-menu",
        text: "Choose an action from a menu",
      },
      {
        name: "BlessContextMenu",
        slug: "context-menu",
        text: "Find actions for a specific item",
      },
      {
        name: "BlessCommand",
        slug: "command",
        text: "Search for a command from the keyboard",
      },
      {
        name: "BlessGallery",
        slug: "gallery",
        text: "Browse a collection of images",
      },
      {
        name: "BlessLightbox",
        slug: "lightbox",
        text: "Inspect one image at a larger size",
      },
      {
        name: "BlessToaster",
        slug: "toaster",
        text: "Show the result of an action briefly",
      },
      {
        name: "BlessNotificationInbox",
        slug: "notification-inbox",
        text: "Catch up on unread notifications",
      },
      {
        name: "BlessSplash",
        slug: "splash",
        text: "Introduce an app while it starts",
      },
      {
        name: "BlessConfetti",
        slug: "confetti",
        text: "Celebrate a completed task",
      },
      {
        name: "BlessCoachmark",
        slug: "coachmark",
        text: "Point out a feature beside its control",
      },
      {
        name: "BlessOnboardingChecklist",
        slug: "onboarding-checklist",
        text: "See which setup tasks remain",
      },
    ],
  },
  {
    title: "Conversation",
    items: [
      {
        name: "BlessMessage",
        slug: "message",
        text: "Read a message in a conversation",
      },
      {
        name: "BlessThread",
        slug: "thread",
        text: "Follow replies to a message",
      },
      {
        name: "BlessMarginComments",
        slug: "margin-comments",
        text: "Discuss a passage in the margin",
      },
      {
        name: "BlessShareAccess",
        slug: "share-access",
        text: "Choose who can open or edit a document",
      },
      {
        name: "BlessMindMap",
        slug: "mind-map",
        text: "Explore how ideas branch from a topic",
      },
      {
        name: "BlessTimeTracker",
        slug: "time-tracker",
        text: "Record time spent on a task",
      },
      {
        name: "BlessRoomBooking",
        slug: "room-booking",
        text: "Find a room for a meeting",
      },
      {
        name: "BlessFileBrowser",
        slug: "file-browser",
        text: "Browse files and folders",
      },
      {
        name: "BlessReactions",
        slug: "reactions",
        text: "React to a message",
      },
      {
        name: "BlessActivityFeed",
        slug: "activity-feed",
        text: "Catch up on recent activity",
      },
      {
        name: "BlessPostComposer",
        slug: "post-composer",
        text: "Draft a post before publishing",
      },
      {
        name: "BlessStories",
        slug: "stories",
        text: "Move through a sequence of short updates",
      },
      {
        name: "BlessFollowButton",
        slug: "follow-button",
        text: "Follow an account and undo the choice",
      },
      {
        name: "BlessTrendList",
        slug: "trend-list",
        text: "See which topics are gaining attention",
      },
      {
        name: "BlessReportDialog",
        slug: "report-dialog",
        text: "Explain why a post needs review",
      },
      {
        name: "BlessGroupCard",
        slug: "group-card",
        text: "Check a group before joining",
      },
      {
        name: "BlessForumTopics",
        slug: "forum-topics",
        text: "Find a discussion to follow",
      },
      {
        name: "BlessLeaderboard",
        slug: "leaderboard",
        text: "Compare positions in a ranking",
      },
      {
        name: "BlessReviewSummary",
        slug: "review-summary",
        text: "See how ratings are distributed",
      },
      {
        name: "BlessProfileCard",
        slug: "profile-card",
        text: "Get to know a person at a glance",
      },
      {
        name: "BlessBubble",
        slug: "bubble",
        text: "Place a line of speech beside its speaker",
      },
      {
        name: "BlessReadReceipt",
        slug: "read-receipt",
        text: "Check whether a message was read",
      },
      {
        name: "BlessEmailView",
        slug: "email-view",
        text: "Read an email and inspect its sender",
      },
      {
        name: "BlessEmailComposer",
        slug: "email-composer",
        text: "Address and compose an email",
      },
      {
        name: "BlessCallScreen",
        slug: "call-screen",
        text: "See who is on a call",
      },
      {
        name: "BlessContactPicker",
        slug: "contact-picker",
        text: "Choose someone from your contacts",
      },
      {
        name: "BlessMarker",
        slug: "marker",
        text: "Mark where new messages begin",
      },
      {
        name: "BlessAttachment",
        slug: "attachment",
        text: "Inspect a file attached to a message",
      },
      {
        name: "BlessMessageScroller",
        slug: "message-scroller",
        text: "Return to the latest message",
      },
      {
        name: "BlessConversationList",
        slug: "conversation-list",
        text: "Choose a conversation to reopen",
      },
      {
        name: "BlessQuestionnaire",
        slug: "questionnaire",
        text: "Answer a series of questions",
      },
      {
        name: "BlessQuiz",
        slug: "quiz",
        text: "Check an answer and read the feedback",
      },
      {
        name: "BlessFlashcards",
        slug: "flashcards",
        text: "Recall an answer before flipping a card",
      },
      {
        name: "BlessLessonPath",
        slug: "lesson-path",
        text: "Find the next lesson",
      },
      {
        name: "BlessCourseCard",
        slug: "course-card",
        text: "Preview a course before starting",
      },
      {
        name: "BlessGradebook",
        slug: "gradebook",
        text: "Compare scores across assignments",
      },
      {
        name: "BlessAssignment",
        slug: "assignment",
        text: "Check what an assignment requires",
      },
      {
        name: "BlessCertificate",
        slug: "certificate",
        text: "Recognize completion of a course",
      },
      {
        name: "BlessLessonVideo",
        slug: "lesson-video",
        text: "Follow a video lesson",
      },
      {
        name: "BlessAchievements",
        slug: "achievements",
        text: "See which milestones have been reached",
      },
      {
        name: "BlessPoll",
        slug: "poll",
        text: "Cast a vote and compare results",
      },
      {
        name: "BlessPresenceCursors",
        slug: "presence-cursors",
        text: "See where others are working",
      },
      {
        name: "BlessTypingIndicator",
        slug: "typing-indicator",
        text: "See who is writing a reply",
      },
      {
        name: "BlessPromptInput",
        slug: "prompt-input",
        text: "Draft a request for an assistant",
      },
      {
        name: "BlessStreamingText",
        slug: "streaming-text",
        text: "Read a reply as it arrives",
      },
      {
        name: "BlessToolCall",
        slug: "tool-call",
        text: "Check the outcome of a tool call",
      },
      {
        name: "BlessReasoning",
        slug: "reasoning",
        text: "Inspect a reasoning summary",
      },
      {
        name: "BlessSources",
        slug: "sources",
        text: "Follow the references behind an answer",
      },
      {
        name: "BlessMessageFeedback",
        slug: "message-feedback",
        text: "Rate the usefulness of a reply",
      },
      {
        name: "BlessContextMeter",
        slug: "context-meter",
        text: "Check how much context remains",
      },
      {
        name: "BlessModelPicker",
        slug: "model-picker",
        text: "Choose a model for the next request",
      },
      {
        name: "BlessAgentPlan",
        slug: "agent-plan",
        text: "Follow an agent’s progress through a plan",
      },
      {
        name: "BlessChatHistory",
        slug: "chat-history",
        text: "Return to an earlier chat",
      },
      {
        name: "BlessVoiceInput",
        slug: "voice-input",
        text: "Record a spoken request",
      },
      {
        name: "BlessSuggestions",
        slug: "suggestions",
        text: "Choose a suggested reply",
      },
    ],
  },
  {
    title: "Chart",
    items: [
      {
        name: "BlessQrCode",
        slug: "qr-code",
        text: "Scan a value with a phone",
      },
      {
        name: "BlessChart",
        slug: "chart",
        text: "Give a chart a title, legend and explanation",
      },
      {
        name: "BlessSparkline",
        slug: "sparkline",
        text: "Read a trend beside a number",
      },
      {
        name: "BlessTreemap",
        slug: "treemap",
        text: "Compare the size of nested groups",
      },
      {
        name: "BlessSankey",
        slug: "sankey",
        text: "Follow a flow from source to destination",
      },
      {
        name: "BlessBarChart",
        slug: "bar-chart",
        text: "Compare amounts across categories",
      },
      {
        name: "BlessLineChart",
        slug: "line-chart",
        text: "Track changes over time",
      },
      {
        name: "BlessDonutChart",
        slug: "donut-chart",
        text: "Compare each share of a total",
      },
      {
        name: "BlessScatterChart",
        slug: "scatter-chart",
        text: "Look for a relationship between two measures",
      },
      {
        name: "BlessBoxPlot",
        slug: "box-plot",
        text: "Compare the spread and midpoint of samples",
      },
      {
        name: "BlessHeatmap",
        slug: "heatmap",
        text: "Find patterns across a grid of values",
      },
      {
        name: "BlessHistogram",
        slug: "histogram",
        text: "See which ranges contain the most observations",
      },
      {
        name: "BlessWaterfallChart",
        slug: "waterfall-chart",
        text: "Trace how gains and losses change a total",
      },
      {
        name: "BlessBulletChart",
        slug: "bullet-chart",
        text: "Compare an actual value with its target",
      },
      {
        name: "BlessCandlestick",
        slug: "candlestick",
        text: "Compare opening and closing prices",
      },
      {
        name: "BlessOrderBook",
        slug: "order-book",
        text: "Inspect buy and sell orders",
      },
      {
        name: "BlessCurrencyConverter",
        slug: "currency-converter",
        text: "Convert an amount between currencies",
      },
      {
        name: "BlessBudgetBars",
        slug: "budget-bars",
        text: "Check spending against each budget",
      },
      {
        name: "BlessPaymentSchedule",
        slug: "payment-schedule",
        text: "See which payments are due next",
      },
      {
        name: "BlessSunburst",
        slug: "sunburst",
        text: "Explore nested parts of a whole",
      },
      {
        name: "BlessDumbbell",
        slug: "dumbbell",
        text: "Compare two values for each group",
      },
      {
        name: "BlessWaffle",
        slug: "waffle",
        text: "Count the units that make up a share",
      },
      {
        name: "BlessPyramid",
        slug: "pyramid",
        text: "Compare the levels of a hierarchy",
      },
      {
        name: "BlessRadialBar",
        slug: "radial-bar",
        text: "Compare magnitudes around a circle",
      },
      {
        name: "BlessStreamgraph",
        slug: "streamgraph",
        text: "Follow changing contributions over time",
      },
      {
        name: "BlessPareto",
        slug: "pareto",
        text: "Find the few causes behind most occurrences",
      },
      {
        name: "BlessBumpChart",
        slug: "bump-chart",
        text: "Track changes in rank",
      },
      {
        name: "BlessLollipop",
        slug: "lollipop",
        text: "Compare categories along a common baseline",
      },
      {
        name: "BlessVenn",
        slug: "venn",
        text: "Find what two sets have in common",
      },
      {
        name: "BlessRoseChart",
        slug: "rose-chart",
        text: "Compare values by the length of each sector",
      },
      {
        name: "BlessSlopeChart",
        slug: "slope-chart",
        text: "Compare the direction of change between two points",
      },
      {
        name: "BlessBeeswarm",
        slug: "beeswarm",
        text: "Inspect individual observations in a distribution",
      },
      {
        name: "BlessMarimekko",
        slug: "marimekko",
        text: "Compare category size and composition together",
      },
      {
        name: "BlessPictogram",
        slug: "pictogram",
        text: "Represent a quantity with repeated symbols",
      },
      {
        name: "BlessRangeChart",
        slug: "range-chart",
        text: "Compare the lowest and highest values",
      },
      {
        name: "BlessChordDiagram",
        slug: "chord-diagram",
        text: "Trace connections between groups",
      },
      {
        name: "BlessParallelCoordinates",
        slug: "parallel-coordinates",
        text: "Compare records across several measures",
      },
      {
        name: "BlessSmallMultiples",
        slug: "small-multiples",
        text: "Compare the same trend across groups",
      },
      {
        name: "BlessSleepChart",
        slug: "sleep-chart",
        text: "Follow sleep stages through the night",
      },
      {
        name: "BlessControlChart",
        slug: "control-chart",
        text: "Check a process against its control limits",
      },
      {
        name: "BlessPricingTable",
        slug: "pricing-table",
        text: "Compare plans before choosing one",
      },
      {
        name: "BlessPrice",
        slug: "price",
        text: "Read the current price and any discount",
      },
      {
        name: "BlessProductCard",
        slug: "product-card",
        text: "Inspect a product before adding it to a cart",
      },
      {
        name: "BlessCartDrawer",
        slug: "cart-drawer",
        text: "Review the cart without leaving the page",
      },
      {
        name: "BlessWishlistButton",
        slug: "wishlist-button",
        text: "Save an item for later or remove it",
      },
      {
        name: "BlessTestimonials",
        slug: "testimonials",
        text: "Read what customers said",
      },
      {
        name: "BlessFaqSearch",
        slug: "faq-search",
        text: "Find an answer among common questions",
      },
      {
        name: "BlessComparisonTable",
        slug: "comparison-table",
        text: "Compare options feature by feature",
      },
      {
        name: "BlessNewsletterSignup",
        slug: "newsletter-signup",
        text: "Subscribe to future updates",
      },
      {
        name: "BlessOrderSummary",
        slug: "order-summary",
        text: "Verify the items and total before ordering",
      },
      {
        name: "BlessCouponInput",
        slug: "coupon-input",
        text: "Apply a discount code",
      },
      {
        name: "BlessShipmentTracker",
        slug: "shipment-tracker",
        text: "Find the latest update on a shipment",
      },
      {
        name: "BlessVariantPicker",
        slug: "variant-picker",
        text: "Choose an available version of a product",
      },
      {
        name: "BlessFunnel",
        slug: "funnel",
        text: "Find the stage where people drop out",
      },
      {
        name: "BlessRadar",
        slug: "radar",
        text: "Compare profiles across several dimensions",
      },
      {
        name: "BlessStat",
        slug: "stat",
        text: "Read a key number and its change",
      },
      {
        name: "BlessVitalsPanel",
        slug: "vitals-panel",
        text: "Review recent measurements together",
      },
      {
        name: "BlessMedicationSchedule",
        slug: "medication-schedule",
        text: "See when each dose is scheduled",
      },
      {
        name: "BlessWorkoutLog",
        slug: "workout-log",
        text: "Review exercises in a training session",
      },
      {
        name: "BlessBodyMap",
        slug: "body-map",
        text: "Identify a region on a body diagram",
      },
      {
        name: "BlessAppointmentCard",
        slug: "appointment-card",
        text: "Check when and where to attend a visit",
      },
      {
        name: "BlessDeviceTile",
        slug: "device-tile",
        text: "Check the state of a connected device",
      },
      {
        name: "BlessThermostat",
        slug: "thermostat",
        text: "Adjust the target temperature",
      },
      {
        name: "BlessFloorPlan",
        slug: "floor-plan",
        text: "Locate a room on a plan",
      },
      {
        name: "BlessSceneButtons",
        slug: "scene-buttons",
        text: "Apply a saved set of device settings",
      },
      {
        name: "BlessBatteryLevel",
        slug: "battery-level",
        text: "Check the charge remaining",
      },
      {
        name: "BlessBalanceCard",
        slug: "balance-card",
        text: "See the balance of an account",
      },
      {
        name: "BlessTransactionList",
        slug: "transaction-list",
        text: "Find a payment in account history",
      },
      {
        name: "BlessPriceTicker",
        slug: "price-ticker",
        text: "Follow changes in market prices",
      },
      {
        name: "BlessDescriptions",
        slug: "descriptions",
        text: "Look up the details of a record",
      },
      {
        name: "BlessRecordHeader",
        slug: "record-header",
        text: "Identify a record before acting on it",
      },
      {
        name: "BlessCsvImport",
        slug: "csv-import",
        text: "Match columns before importing rows",
      },
      {
        name: "BlessAuditLog",
        slug: "audit-log",
        text: "Trace who changed a record and when",
      },
      {
        name: "BlessInvoice",
        slug: "invoice",
        text: "Review charges and the amount due",
      },
      {
        name: "BlessTicketView",
        slug: "ticket-view",
        text: "Inspect a support request",
      },
      {
        name: "BlessSlaTimer",
        slug: "sla-timer",
        text: "See how long remains to meet a service target",
      },
      {
        name: "BlessLineItemEditor",
        slug: "line-item-editor",
        text: "Adjust quantities and check the new total",
      },
      {
        name: "BlessJournalEntry",
        slug: "journal-entry",
        text: "Balance debits and credits",
      },
      {
        name: "BlessStockLevels",
        slug: "stock-levels",
        text: "Spot items running low",
      },
      {
        name: "BlessBillOfMaterials",
        slug: "bill-of-materials",
        text: "Check which parts an assembly needs",
      },
      {
        name: "BlessSkuField",
        slug: "sku-field",
        text: "Identify a product by its stock code",
      },
      {
        name: "BlessUnitConverter",
        slug: "unit-converter",
        text: "Convert quantities between units",
      },
      {
        name: "BlessDocumentStatus",
        slug: "document-status",
        text: "Find out where a document needs attention",
      },
      {
        name: "BlessPayslip",
        slug: "payslip",
        text: "Compare earnings, deductions and take-home pay",
      },
      {
        name: "BlessWorkOrderCard",
        slug: "work-order-card",
        text: "Check what a work order requires",
      },
      {
        name: "BlessProductionCounter",
        slug: "production-counter",
        text: "Track output against a production target",
      },
      {
        name: "BlessMachineBoard",
        slug: "machine-board",
        text: "Compare the state of machines on a line",
      },
      {
        name: "BlessOeeGauge",
        slug: "oee-gauge",
        text: "Read overall equipment effectiveness",
      },
      {
        name: "BlessDowntimePicker",
        slug: "downtime-picker",
        text: "Record why a machine stopped",
      },
      {
        name: "BlessWorkInstructions",
        slug: "work-instructions",
        text: "Follow the steps of a job",
      },
      {
        name: "BlessQualityCheck",
        slug: "quality-check",
        text: "Record the result of an inspection",
      },
      {
        name: "BlessShiftHandover",
        slug: "shift-handover",
        text: "Pass unfinished work to the next team",
      },
      {
        name: "BlessPickingList",
        slug: "picking-list",
        text: "Check items as you collect an order",
      },
    ],
  },
  {
    title: "Mobile",
    items: [
      {
        name: "BlessLayout",
        slug: "layout",
        text: "Open a drawer and resize the app",
      },
      {
        name: "BlessPullToRefresh",
        slug: "pull-to-refresh",
        text: "Pull down to request fresh results",
      },
      {
        name: "BlessSlideItem",
        slug: "slide-item",
        text: "Swipe a row to reveal its actions",
      },
      {
        name: "BlessActionSheet",
        slug: "action-sheet",
        text: "Choose an action from the bottom of the screen",
      },
      {
        name: "BlessTabPanels",
        slug: "tab-panels",
        text: "Switch between neighboring panels",
      },
      {
        name: "BlessInfiniteScroll",
        slug: "infinite-scroll",
        text: "Load more results as you reach the end",
      },
    ],
  },
  {
    title: "Media",
    items: [
      {
        name: "BlessExcerpt",
        slug: "excerpt",
        text: "Expand a passage or open a focused reader",
      },
      {
        name: "BlessImg",
        slug: "img",
        text: "Reserve space for an image as it loads",
      },
      {
        name: "BlessFigure",
        slug: "figure",
        text: "Keep an illustration with its caption",
      },
      {
        name: "BlessPullQuote",
        slug: "pull-quote",
        text: "Draw attention to a line from an article",
      },
      {
        name: "BlessLiveBlog",
        slug: "live-blog",
        text: "Follow updates as a story unfolds",
      },
      {
        name: "BlessPaywall",
        slug: "paywall",
        text: "Show where subscriber access begins",
      },
      { name: "BlessVideo", slug: "video", text: "Watch a video" },
      {
        name: "BlessParallax",
        slug: "parallax",
        text: "Compare how layers move during scrolling",
      },
      {
        name: "BlessCarousel",
        slug: "carousel",
        text: "Move through a sequence of slides",
      },
      {
        name: "BlessPosterRow",
        slug: "poster-row",
        text: "Browse titles by their cover art",
      },
      {
        name: "BlessEpisodeList",
        slug: "episode-list",
        text: "Choose the next episode to watch",
      },
      {
        name: "BlessPlayQueue",
        slug: "play-queue",
        text: "See what will play next",
      },
      {
        name: "BlessContinueWatching",
        slug: "continue-watching",
        text: "Return to an unfinished episode",
      },
      {
        name: "BlessAudioPlayer",
        slug: "audio-player",
        text: "Listen to a recording",
      },
      {
        name: "BlessMiniPlayer",
        slug: "mini-player",
        text: "Control playback while browsing",
      },
      {
        name: "BlessWaveform",
        slug: "waveform",
        text: "Find a moment in a recording",
      },
      {
        name: "BlessTranscript",
        slug: "transcript",
        text: "Follow spoken words in text",
      },
      {
        name: "BlessLyrics",
        slug: "lyrics",
        text: "Follow the current line during playback",
      },
      {
        name: "BlessChapterList",
        slug: "chapter-list",
        text: "Jump to a chapter in a recording",
      },
      {
        name: "BlessWorldClock",
        slug: "world-clock",
        text: "Compare the time in several cities",
      },
      {
        name: "BlessAudioRecorder",
        slug: "audio-recorder",
        text: "Record and review an audio clip",
      },
      {
        name: "BlessCameraCapture",
        slug: "camera-capture",
        text: "Take a picture with the camera",
      },
      {
        name: "BlessAnnotator",
        slug: "annotator",
        text: "Mark an area of an image",
      },
    ],
  },
];
