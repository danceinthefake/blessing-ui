import type { BlessEmojiGroup } from "../helpers/emoji";
import type { FormulaError } from "../utils/formula";

export type BlessStepStatus = "pending" | "running" | "done" | "failed" | "skipped";
export type BlessAnswerVote = "a" | "b" | "tie" | "bad";
export type BlessApplicationState = "progress" | "action" | "approved" | "rejected";
export type BlessAppointmentStatus = "confirmed" | "pending" | "cancelled";
export type BlessDecision = "approved" | "rejected" | "pending";
export type BlessAuditAction = "created" | "updated" | "deleted" | "viewed";
export type BlessBodyPart =
  | "head"
  | "neck"
  | "chest"
  | "belly"
  | "pelvis"
  | "rightArm"
  | "leftArm"
  | "rightHand"
  | "leftHand"
  | "rightLeg"
  | "leftLeg"
  | "rightFoot"
  | "leftFoot";
export type BlessChangeType = "added" | "changed" | "deprecated" | "removed" | "fixed" | "security";
export type BlessContextKind = "file" | "page" | "image" | "folder" | "selection";
export type BlessDeployState = "queued" | "building" | "ready" | "failed" | "canceled";
export type BlessChecklistDocState = "missing" | "uploaded" | "checking" | "accepted" | "rejected";
export type BlessIncidentStatus = "investigating" | "identified" | "monitoring" | "resolved";
export type BlessInvoiceStatus = "draft" | "sent" | "paid" | "overdue";
export type BlessMachineState = "running" | "idle" | "setup" | "down" | "offline";
export type BlessMeasureKind = "length" | "mass" | "volume" | "temperature";
export type BlessOrderStatus = "processing" | "shipped" | "delivered" | "cancelled";
export type BlessReceiptStatus = "sending" | "sent" | "delivered" | "read" | "failed";
export type BlessRepeatFreq = "daily" | "weekly" | "monthly" | "yearly";
export type BlessRsvpAnswer = "yes" | "maybe" | "no";
export type BlessTraceStatus = "ok" | "error" | "running";
export type BlessAccessRole = "view" | "comment" | "edit";
export type BlessIssueLevel = "info" | "watch" | "stop";
export type BlessSleepStage = "awake" | "rem" | "light" | "deep";
export type BlessStockState = "ok" | "low" | "out";
export type BlessSwipeDecision = "accept" | "reject" | "skip";
export type BlessServiceState = "operational" | "maintenance" | "degraded" | "partial" | "major";
export type BlessThermostatMode = "heat" | "cool" | "auto" | "off";
export type BlessTicketStatus = "open" | "pending" | "solved";
export type BlessTicketPriority = "low" | "normal" | "high" | "urgent";
export type BlessWeather = "clear" | "partly-cloudy" | "cloudy" | "rain" | "storm" | "snow" | "fog";
export type BlessWorkOrderState = "queued" | "running" | "paused" | "blocked" | "done";

export type BlessLabelPack = Record<string, Record<string, unknown>>;

export type BlessLabelsFull = {
  BlessAchievements: Required<
    NonNullable<
      | Partial<{
          title: string;
          earned: (when: string) => string;
          locked: string;
          count: (earned: number, total: number) => string;
        }>
      | undefined
    >
  >;
  BlessAddressFields: Required<
    NonNullable<
      | Partial<{
          country: string;
          line1: string;
          line2: string;
          city: string;
          state: string;
          province: string;
          prefecture: string;
          county: string;
          zip: string;
          postcode: string;
          postal: string;
        }>
      | undefined
    >
  >;
  BlessAgentPlan: Required<
    NonNullable<
      | Partial<
          Record<BlessStepStatus, string> & { summary: (done: number, total: number) => string }
        >
      | undefined
    >
  >;
  BlessAnnotator: Required<
    NonNullable<
      | Partial<{
          tools: string;
          select: string;
          box: string;
          pin: string;
          add: string;
          remove: string;
          name: string;
          regions: string;
          regionName: (kind: "box" | "pin", n: number, label: string) => string;
          added: (name: string) => string;
          removed: (name: string) => string;
          moved: (x: number, y: number) => string;
          hint: string;
        }>
      | undefined
    >
  >;
  BlessAnswerCompare: Required<
    NonNullable<
      | Partial<
          Record<BlessAnswerVote, string> & {
            prompt: string;
            answer: (letter: string) => string;
            question: string;
            thanks: string;
          }
        >
      | undefined
    >
  >;
  BlessApiEndpoint: Required<
    NonNullable<
      | Partial<{
          params: string;
          name: string;
          type: string;
          where: string;
          required: string;
          optional: string;
          example: string;
          responses: string;
        }>
      | undefined
    >
  >;
  BlessApiKeyField: { copyFailed?: string } & Required<
    NonNullable<
      | Partial<{
          show: string;
          hide: string;
          copy: string;
          copied: string;
          regenerate: string;
          confirm: string;
          confirmLabel: string;
          cancel: string;
          created: (when: string) => string;
          lastUsed: (when: string) => string;
        }>
      | undefined
    >
  >;
  BlessApplicationStatus: Required<
    NonNullable<
      | Partial<
          Record<BlessApplicationState, string> & {
            reference: string;
            steps: string;
            done: string;
            now: string;
            later: string;
            next: string;
          }
        >
      | undefined
    >
  >;
  BlessAppointmentCard: Required<
    NonNullable<
      | Partial<
          Record<BlessAppointmentStatus, string> & {
            video: string;
            join: string;
            reschedule: string;
            cancel: string;
          }
        >
      | undefined
    >
  >;
  BlessApprovalFlow: Required<
    NonNullable<
      | Partial<
          Record<BlessDecision, string> & {
            title: string;
            approve: string;
            reject: string;
            note: string;
            all: string;
            any: string;
            done: string;
            stopped: string;
            waiting: (step: string) => string;
          }
        >
      | undefined
    >
  >;
  BlessArticleHeader: Required<
    NonNullable<
      | Partial<{
          by: (name: string) => string;
          read: (minutes: number) => string;
          updated: (date: string) => string;
        }>
      | undefined
    >
  >;
  BlessArtifactPanel: { copyFailed?: string } & Required<
    NonNullable<
      | Partial<{
          panel: string;
          version: (n: number, total: number) => string;
          older: string;
          newer: string;
          copy: string;
          copied: string;
          download: string;
          close: string;
          writing: string;
        }>
      | undefined
    >
  >;
  BlessAssignment: Required<
    NonNullable<
      | Partial<{
          due: (when: string) => string;
          points: (n: number) => string;
          todo: string;
          done: string;
          late: string;
          graded: string;
          yourWork: string;
          drop: string;
          submit: string;
          submittedAt: (when: string) => string;
          grade: string;
          feedback: string;
        }>
      | undefined
    >
  >;
  BlessAudioRecorder: Required<
    NonNullable<
      | Partial<{
          record: string;
          pause: string;
          resume: string;
          stop: string;
          again: string;
          recording: string;
          paused: string;
          done: string;
          unavailable: string;
        }>
      | undefined
    >
  >;
  BlessAuditLog: Required<
    NonNullable<
      | Partial<
          Record<BlessAuditAction, string> & {
            title: string;
            from: string;
            to: string;
            empty: string;
          }
        >
      | undefined
    >
  >;
  BlessAvailabilityGrid: Required<
    NonNullable<Partial<{ label: string; free: string; busy: string }> | undefined>
  >;
  BlessAvatarGroup: Required<NonNullable<Partial<{ more: (n: number) => string }> | undefined>>;
  BlessAzIndex: Required<NonNullable<Partial<{ letters: string; other: string }> | undefined>>;
  BlessBalanceCard: Required<
    NonNullable<
      Partial<{ show: string; hide: string; hidden: string; up: string; down: string }> | undefined
    >
  >;
  BlessBarChart: Required<NonNullable<Partial<{ category: string }> | undefined>>;
  BlessBatteryLevel: Required<
    NonNullable<Partial<{ battery: string; charging: string; low: string }> | undefined>
  >;
  BlessBeeswarm: Required<
    NonNullable<
      | Partial<{
          group: string;
          count: string;
          min: string;
          median: string;
          max: string;
          all: string;
        }>
      | undefined
    >
  >;
  BlessBillOfMaterials: Required<
    NonNullable<
      | Partial<{
          title: string;
          build: string;
          per: (q: string) => string;
          total: (q: string) => string;
          cost: (amount: string) => string;
          open: (name: string) => string;
        }>
      | undefined
    >
  >;
  BlessBodyMap: Required<
    NonNullable<
      | Partial<
          Record<BlessBodyPart, string> & {
            title: string;
            chosen: (parts: string) => string;
            none: string;
          }
        >
      | undefined
    >
  >;
  BlessBoxPlot: Required<
    NonNullable<
      | Partial<{
          group: string;
          min: string;
          q1: string;
          median: string;
          q3: string;
          max: string;
          outliers: string;
        }>
      | undefined
    >
  >;
  BlessBudgetBars: Required<
    NonNullable<
      | Partial<{
          title: string;
          of: (spent: string, budget: string) => string;
          left: (amount: string) => string;
          over: (amount: string) => string;
          total: string;
        }>
      | undefined
    >
  >;
  BlessBulkActionBar: Required<
    NonNullable<
      Partial<{ label: string; selected: (n: number) => string; clear: string }> | undefined
    >
  >;
  BlessBulletChart: Required<
    NonNullable<
      Partial<{ target: string; band: (index: number, count: number) => string }> | undefined
    >
  >;
  BlessBumpChart: Required<
    NonNullable<
      Partial<{ step: string; rank: (rank: number, value: string) => string }> | undefined
    >
  >;
  BlessCalendar: Required<NonNullable<Partial<{ prev: string; next: string }> | undefined>>;
  BlessCallScreen: Required<
    NonNullable<
      | Partial<{
          title: string;
          mute: string;
          camera: string;
          share: string;
          leave: string;
          muted: string;
          speaking: string;
          controls: string;
        }>
      | undefined
    >
  >;
  BlessCameraCapture: Required<
    NonNullable<
      | Partial<{
          start: string;
          capture: string;
          switch: string;
          retake: string;
          preview: string;
          photo: string;
          unavailable: string;
        }>
      | undefined
    >
  >;
  BlessCandlestick: Required<
    NonNullable<
      | Partial<{ period: string; open: string; high: string; low: string; close: string }>
      | undefined
    >
  >;
  BlessCardInput: Required<NonNullable<Partial<{ invalid: string }> | undefined>>;
  BlessCartDrawer: Required<
    NonNullable<
      | Partial<{
          title: (count: number) => string;
          empty: string;
          subtotal: string;
          note: string;
          checkout: string;
          remove: (name: string) => string;
          less: (name: string) => string;
          more: (name: string) => string;
          quantity: (name: string) => string;
        }>
      | undefined
    >
  >;
  BlessCertificate: Required<
    NonNullable<
      | Partial<{
          title: string;
          given: string;
          completed: string;
          on: (date: string) => string;
          code: (code: string) => string;
          verify: string;
        }>
      | undefined
    >
  >;
  BlessChangelog: Required<NonNullable<Partial<Record<BlessChangeType, string>> | undefined>>;
  BlessChapterList: Required<
    NonNullable<Partial<{ title: string; length: (minutes: number) => string }> | undefined>
  >;
  BlessChatHistory: Required<
    NonNullable<
      | Partial<{
          title: string;
          search: string;
          none: string;
          today: string;
          yesterday: string;
          week: string;
          month: string;
          older: string;
          rename: string;
          remove: string;
        }>
      | undefined
    >
  >;
  BlessCheckAnswers: Required<
    NonNullable<
      | Partial<{ change: string; empty: string; agree: string; send: string; mustAgree: string }>
      | undefined
    >
  >;
  BlessChordDiagram: Required<
    NonNullable<Partial<{ from: string; to: (name: string) => string }> | undefined>
  >;
  BlessCoachmark: Required<
    NonNullable<Partial<{ dot: (text: string) => string; ok: string }> | undefined>
  >;
  BlessGherkin: {
    copyFailed?: string;
    selectCode?: string;
    copy: string;
    copied: string;
    copiedLive: string;
    examples: string;
  };
  BlessCodeBlock: { copyFailed?: string; selectCode?: string } & Required<
    NonNullable<Partial<{ copy: string; copied: string; copiedLive: string }> | undefined>
  >;
  BlessColorSwatches: Required<NonNullable<Partial<{ label: string }> | undefined>>;
  BlessCommand: Required<
    NonNullable<
      | Partial<{
          recent: string;
          scope: (label: string) => string;
          clearScope: string;
          scopeHint: (parts: string[]) => string;
        }>
      | undefined
    >
  >;
  BlessCommitList: Required<
    NonNullable<
      | Partial<{
          day: (date: string) => string;
          changes: (added: number, removed: number) => string;
          copy: string;
          copied: string;
        }>
      | undefined
    >
  >;
  BlessComparisonTable: Required<
    NonNullable<Partial<{ feature: string; yes: string; no: string; title: string }> | undefined>
  >;
  BlessConnectionStatus: Required<
    NonNullable<
      Partial<{ online: string; back: string; connecting: string; offline: string }> | undefined
    >
  >;
  BlessConsentBanner: Required<
    NonNullable<
      | Partial<{
          title: string;
          message: string;
          accept: string;
          reject: string;
          customize: string;
          save: string;
          policy: string;
          required: string;
        }>
      | undefined
    >
  >;
  BlessContactForm: Required<
    NonNullable<
      | Partial<{
          name: string;
          email: string;
          topic: string;
          message: string;
          send: string;
          sending: string;
          sent: string;
          error: string;
          needName: string;
          needEmail: string;
          needMessage: string;
        }>
      | undefined
    >
  >;
  BlessContactPicker: Required<
    NonNullable<
      | Partial<{
          title: string;
          search: string;
          recent: string;
          all: string;
          none: string;
          chosen: string;
          remove: string;
        }>
      | undefined
    >
  >;
  BlessContextChips: Required<
    NonNullable<
      | Partial<Record<BlessContextKind, string> & { list: string; add: string; remove: string }>
      | undefined
    >
  >;
  BlessContextMeter: Required<
    NonNullable<
      | Partial<{
          title: string;
          free: string;
          used: (used: string, max: string, share: string) => string;
        }>
      | undefined
    >
  >;
  BlessContinueWatching: Required<
    NonNullable<
      | Partial<{
          title: string;
          left: (minutes: number) => string;
          done: (percent: number) => string;
          remove: (title: string) => string;
        }>
      | undefined
    >
  >;
  BlessContrastChecker: Required<
    NonNullable<
      | Partial<{
          text: string;
          background: string;
          swap: string;
          ratio: string;
          sample: string;
          pass: string;
          fail: string;
          invalid: string;
          aaText: string;
          aaLarge: string;
          aaaText: string;
          aaaLarge: string;
          ui: string;
        }>
      | undefined
    >
  >;
  BlessControlChart: Required<
    NonNullable<
      | Partial<{
          title: string;
          center: string;
          ucl: string;
          lcl: string;
          inControl: string;
          out: (count: number) => string;
          point: string;
          value: string;
          state: string;
          ok: string;
          bad: string;
        }>
      | undefined
    >
  >;
  BlessConversationList: Required<
    NonNullable<
      | Partial<{
          title: string;
          typing: string;
          online: string;
          unread: (count: number) => string;
        }>
      | undefined
    >
  >;
  BlessCopyButton: { copyFailed?: string } & Required<
    NonNullable<Partial<{ copy: string; copied: string; copiedLive: string }> | undefined>
  >;
  BlessCountdownBanner: Required<
    NonNullable<
      | Partial<{
          startsIn: string;
          live: string;
          startsAt: (date: string) => string;
          days: string;
          hours: string;
          minutes: string;
          seconds: string;
        }>
      | undefined
    >
  >;
  BlessCouponInput: Required<
    NonNullable<
      | Partial<{
          label: string;
          apply: string;
          remove: (code: string) => string;
          applied: (code: string) => string;
        }>
      | undefined
    >
  >;
  BlessCourseCard: Required<
    NonNullable<
      | Partial<{
          by: (name: string) => string;
          lessons: (n: number) => string;
          level: string;
          done: (pct: number) => string;
          finished: string;
        }>
      | undefined
    >
  >;
  BlessCronInput: Required<
    NonNullable<
      | Partial<{
          minute: string;
          hour: string;
          day: string;
          month: string;
          weekday: string;
          next: string;
          invalid: string;
        }>
      | undefined
    >
  >;
  BlessCropper: Required<
    NonNullable<
      | Partial<{
          size: (width: number, height: number, x: number, y: number) => string;
          hint: string;
          rotateLeft: string;
          rotateRight: string;
          loadError: string;
        }>
      | undefined
    >
  >;
  BlessCsvImport: { readFailed?: string } & Required<
    NonNullable<
      | Partial<{
          file: string;
          match: string;
          skip: string;
          required: string;
          previewTitle: string;
          rows: (count: number) => string;
          missing: (count: number) => string;
          unmatched: (fields: string) => string;
          import: (count: number) => string;
          empty: string;
        }>
      | undefined
    >
  >;
  BlessCurrencyConverter: Required<
    NonNullable<
      | Partial<{
          amount: string;
          from: string;
          to: string;
          swap: string;
          result: string;
          updated: (when: string) => string;
        }>
      | undefined
    >
  >;
  BlessDataTable: Required<
    NonNullable<
      | Partial<{
          search: string;
          selectPage: string;
          rowsPerPage: string;
          selectRow: (name: string) => string;
          resize: (column: string) => string;
          table: string;
          columns: string;
          rows: (n: number) => string;
          perPage: (n: number) => string;
          row: (n: number) => string;
          selected: (n: number) => string;
        }>
      | undefined
    >
  >;
  BlessDataView: Required<
    NonNullable<Partial<{ layout: string; list: string; grid: string; empty: string }> | undefined>
  >;
  BlessDateTimePicker: Required<NonNullable<Partial<{ time: string }> | undefined>>;
  BlessDeliveryPicker: Required<
    NonNullable<Partial<{ day: string; time: string; free: string; full: string }> | undefined>
  >;
  BlessDeployList: Required<
    NonNullable<
      | Partial<
          Record<BlessDeployState, string> & {
            live: string;
            open: string;
            rollback: string;
            redeploy: string;
            list: string;
          }
        >
      | undefined
    >
  >;
  BlessDeviceTile: Required<
    NonNullable<
      | Partial<{ on: string; off: string; offline: string; power: (name: string) => string }>
      | undefined
    >
  >;
  BlessDocumentChecklist: Required<
    NonNullable<
      | Partial<
          Record<BlessChecklistDocState, string> & {
            progress: (done: number, total: number) => string;
            required: string;
            optional: string;
            upload: string;
            replace: string;
            remove: (name: string) => string;
          }
        >
      | undefined
    >
  >;
  BlessDocumentStatus: Required<
    NonNullable<
      | Partial<{
          title: string;
          done: string;
          current: string;
          next: string;
          move: (state: string) => string;
        }>
      | undefined
    >
  >;
  BlessDonutChart: Required<NonNullable<Partial<{ total: string }> | undefined>>;
  BlessDowntimePicker: Required<
    NonNullable<
      | Partial<{
          title: (machine: string) => string;
          unplanned: string;
          planned: string;
          note: string;
          save: string;
        }>
      | undefined
    >
  >;
  BlessDumbbell: Required<
    NonNullable<Partial<{ start: string; end: string; row: string; change: string }> | undefined>
  >;
  BlessDurationInput: Required<NonNullable<Partial<{ invalid: string }> | undefined>>;
  BlessEditor: Required<
    NonNullable<
      | Partial<
          Record<
            | "bold"
            | "strike"
            | "code"
            | "italic"
            | "h1"
            | "h2"
            | "h3"
            | "bulletList"
            | "orderedList"
            | "blockquote"
            | "codeBlock"
            | "hr"
            | "undo"
            | "redo",
            string
          >
        >
      | undefined
    >
  >;
  BlessEligibilityCheck: Required<
    NonNullable<
      | Partial<{
          question: (n: number) => string;
          next: string;
          back: string;
          restart: string;
          pick: string;
          yes: string;
          no: string;
        }>
      | undefined
    >
  >;
  BlessEmailComposer: Required<
    NonNullable<
      | Partial<{
          title: string;
          to: string;
          cc: string;
          addCc: string;
          subject: string;
          body: string;
          send: string;
          discard: string;
          hint: string;
          noRecipient: string;
          bad: (addresses: string) => string;
        }>
      | undefined
    >
  >;
  BlessEmailView: Required<
    NonNullable<
      | Partial<{ to: string; cc: string; details: string; attachments: (count: number) => string }>
      | undefined
    >
  >;
  BlessEmojiPicker: Required<
    NonNullable<
      | Partial<
          {
            search: string;
            groups: string;
            recent: string;
            results: string;
            empty: string;
          } & Record<BlessEmojiGroup, string>
        >
      | undefined
    >
  >;
  BlessEpisodeList: Required<
    NonNullable<
      | Partial<{
          title: string;
          play: (n: number, title: string) => string;
          length: (minutes: number) => string;
          left: (minutes: number) => string;
          watched: string;
          playing: string;
        }>
      | undefined
    >
  >;
  BlessEventCalendar: Required<
    NonNullable<
      | Partial<{
          prev: string;
          next: string;
          today: string;
          more: (n: number) => string;
          less: string;
        }>
      | undefined
    >
  >;
  BlessExcerpt: Required<
    NonNullable<
      | Partial<{
          expand: string;
          collapse: string;
          openReader: string;
          closeReader: string;
          readerTitle: string;
        }>
      | undefined
    >
  >;
  BlessFacetFilter: Required<
    NonNullable<
      | Partial<{
          title: string;
          price: string;
          min: string;
          max: string;
          clear: string;
          clearAll: (count: number) => string;
        }>
      | undefined
    >
  >;
  BlessFaqSearch: Required<
    NonNullable<
      | Partial<{ search: string; none: string; count: (shown: number, total: number) => string }>
      | undefined
    >
  >;
  BlessFeatureFlags: Required<
    NonNullable<
      | Partial<{ title: string; rollout: (pct: number) => string; everyone: string; off: string }>
      | undefined
    >
  >;
  BlessFigure: Required<NonNullable<Partial<{ credit: (who: string) => string }> | undefined>>;
  BlessFileBrowser: Required<
    NonNullable<
      | Partial<{
          path: string;
          view: string;
          grid: string;
          list: string;
          name: string;
          modified: string;
          size: string;
          folder: string;
          empty: string;
          items: (n: number) => string;
        }>
      | undefined
    >
  >;
  BlessFilterBar: Required<
    NonNullable<
      | Partial<{
          label: string;
          add: string;
          clear: string;
          done: string;
          remove: string;
          op: string;
          value: string;
          eq: string;
          neq: string;
          contains: string;
          starts: string;
          lt: string;
          lte: string;
          gt: string;
          gte: string;
          empty: string;
          notEmpty: string;
          before: string;
          onOrBefore: string;
          after: string;
          onOrAfter: string;
        }>
      | undefined
    >
  >;
  BlessFlashcards: Required<
    NonNullable<
      | Partial<{
          flip: string;
          know: string;
          again: string;
          restart: string;
          progress: (n: number, total: number) => string;
          done: (known: number, total: number) => string;
        }>
      | undefined
    >
  >;
  BlessFloorPlan: Required<
    NonNullable<
      Partial<{ title: string; devices: (count: number, on: number) => string }> | undefined
    >
  >;
  BlessFollowButton: Required<
    NonNullable<
      | Partial<{
          follow: string;
          following: string;
          followers: (count: string) => string;
          followed: (name: string) => string;
          unfollowed: (name: string) => string;
        }>
      | undefined
    >
  >;
  BlessFootnoteRef: Required<NonNullable<Partial<{ note: (n: number) => string }> | undefined>>;
  BlessFootnotes: Required<
    NonNullable<Partial<{ title: string; back: (n: number) => string }> | undefined>
  >;
  BlessFormula: Required<
    NonNullable<
      | Partial<{
          insert: string;
          result: (value: string) => string;
          error: (e: FormulaError) => string;
          use: (name: string) => string;
        }>
      | undefined
    >
  >;
  BlessForumTopics: Required<
    NonNullable<
      | Partial<{
          title: string;
          pinned: string;
          locked: string;
          solved: string;
          by: (name: string) => string;
          replies: (count: string) => string;
          views: (count: string) => string;
          last: (name: string, time: string) => string;
        }>
      | undefined
    >
  >;
  BlessFunnel: Required<
    NonNullable<
      Partial<{ ofPrev: (n: string) => string; ofFirst: (n: string) => string }> | undefined
    >
  >;
  BlessGantt: Required<
    NonNullable<
      | Partial<{
          span: (task: string, from: string, to: string) => string;
          done: (percent: number) => string;
          after: (names: string[]) => string;
        }>
      | undefined
    >
  >;
  BlessGradebook: Required<
    NonNullable<
      | Partial<{
          caption: string;
          student: string;
          average: string;
          classAverage: string;
          missing: string;
          low: string;
          scoreOf: (student: string, task: string) => string;
          outOf: (max: number) => string;
        }>
      | undefined
    >
  >;
  BlessGroupCard: Required<
    NonNullable<
      | Partial<{
          join: string;
          request: string;
          requested: string;
          member: string;
          public: string;
          private: string;
          members: (count: string) => string;
        }>
      | undefined
    >
  >;
  BlessHabitTracker: Required<
    NonNullable<
      | Partial<{
          habit: string;
          streak: string;
          streakOf: (days: number) => string;
          mark: (habit: string, day: string) => string;
        }>
      | undefined
    >
  >;
  BlessHeatmapCalendar: Required<
    NonNullable<
      | Partial<{
          less: string;
          more: string;
          count: (n: number, unit: string) => string;
          total: (count: string, weeks: number) => string;
          day: (count: string, date: string) => string;
        }>
      | undefined
    >
  >;
  BlessHistogram: Required<NonNullable<Partial<{ range: string; count: string }> | undefined>>;
  BlessIconPicker: Required<
    NonNullable<
      | Partial<{ search: string; group: string; none: string; count: (n: number) => string }>
      | undefined
    >
  >;
  BlessIncidentTimeline: Required<
    NonNullable<
      | Partial<
          Record<"minor" | BlessIncidentStatus | "major" | "critical", string> & {
            affected: string;
            impact: string;
          }
        >
      | undefined
    >
  >;
  BlessInfiniteCanvas: Required<
    NonNullable<
      | Partial<{
          zoomIn: string;
          zoomOut: string;
          reset: string;
          zoom: (percent: number) => string;
          hint: string;
        }>
      | undefined
    >
  >;
  BlessInputNumber: Required<
    NonNullable<Partial<{ decrease: string; increase: string }> | undefined>
  >;
  BlessInputTags: Required<
    NonNullable<
      Partial<{ added: (tags: string) => string; removed: (tag: string) => string }> | undefined
    >
  >;
  BlessInvoice: Required<
    NonNullable<
      | Partial<
          Record<BlessInvoiceStatus, string> & {
            invoice: string;
            from: string;
            to: string;
            issued: string;
            due: string;
            item: string;
            quantity: string;
            price: string;
            amount: string;
            subtotal: string;
            tax: (rate: number) => string;
            total: string;
            paidAmount: string;
            balance: string;
          }
        >
      | undefined
    >
  >;
  BlessJournalEntry: Required<
    NonNullable<
      | Partial<{
          title: string;
          account: string;
          debit: string;
          credit: string;
          memo: string;
          pick: string;
          add: string;
          remove: (row: number) => string;
          field: (what: string, row: number) => string;
          total: string;
          balanced: string;
          off: (amount: string, side: string) => string;
          post: string;
        }>
      | undefined
    >
  >;
  BlessKanban: Required<
    NonNullable<
      | Partial<{
          card: (index: number, column: string) => string;
          moved: (column: string, position: number, total: number) => string;
          position: (column: string, position: number, total: number) => string;
          dropped: (column: string, position: number) => string;
          full: (column: string) => string;
          grabbed: string;
          cancelled: string;
          hint: string;
          roleDescription: string;
        }>
      | undefined
    >
  >;
  BlessKeyValueEditor: Required<
    NonNullable<
      | Partial<{ key: string; value: string; enabled: string; remove: string; duplicate: string }>
      | undefined
    >
  >;
  BlessKnowledgeArticle: Required<
    NonNullable<
      | Partial<{
          updated: (date: string) => string;
          minutes: (n: number) => string;
          contents: string;
          helpful: string;
          yes: string;
          no: string;
          thanks: string;
          related: string;
        }>
      | undefined
    >
  >;
  BlessLeaderboard: Required<
    NonNullable<
      | Partial<{
          rank: string;
          name: string;
          score: string;
          change: string;
          up: (places: number) => string;
          down: (places: number) => string;
          same: string;
          new: string;
          you: string;
        }>
      | undefined
    >
  >;
  BlessLessonPath: Required<
    NonNullable<
      | Partial<{
          title: string;
          done: string;
          current: string;
          locked: string;
          progress: (done: number, total: number) => string;
        }>
      | undefined
    >
  >;
  BlessLessonVideo: Required<
    NonNullable<
      | Partial<{
          notes: string;
          write: string;
          add: (time: string) => string;
          go: (time: string) => string;
          remove: (time: string) => string;
          empty: string;
        }>
      | undefined
    >
  >;
  BlessLightbox: Required<
    NonNullable<
      | Partial<{
          prev: string;
          next: string;
          zoomIn: string;
          zoomOut: string;
          image: (n: number, of: number) => string;
        }>
      | undefined
    >
  >;
  BlessLineItemEditor: Required<
    NonNullable<
      | Partial<{
          title: string;
          product: string;
          quantity: string;
          unit: string;
          price: string;
          discount: string;
          tax: string;
          amount: string;
          add: string;
          remove: (row: number) => string;
          field: (what: string, row: number) => string;
          subtotal: string;
          discounts: string;
          taxes: string;
          total: string;
        }>
      | undefined
    >
  >;
  BlessLiveBlog: Required<
    NonNullable<
      | Partial<{
          title: string;
          live: string;
          pinned: string;
          key: string;
          show: (count: number) => string;
        }>
      | undefined
    >
  >;
  BlessLogViewer: Required<
    NonNullable<
      | Partial<{
          filter: string;
          follow: string;
          empty: string;
          count: (shown: number, total: number) => string;
        }>
      | undefined
    >
  >;
  BlessLollipop: Required<NonNullable<Partial<{ item: string; value: string }> | undefined>>;
  BlessLyrics: Required<
    NonNullable<Partial<{ title: string; seek: (time: string) => string }> | undefined>
  >;
  BlessMachineBoard: Required<
    NonNullable<
      | Partial<
          Record<BlessMachineState, string> & {
            title: string;
            since: (time: string) => string;
            time: (h: number, m: number) => string;
            summary: (parts: string) => string;
          }
        >
      | undefined
    >
  >;
  BlessMapPins: {
    map: string;
    choose?: string;
    zoomIn: string;
    zoomOut: string;
    keys: string;
  };
  BlessMarginComments: Required<
    NonNullable<
      | Partial<{
          comment: string;
          send: string;
          cancel: string;
          placeholder: string;
          on: (index: number) => string;
        }>
      | undefined
    >
  >;
  BlessMarimekko: Required<NonNullable<Partial<{ column: string; share: string }> | undefined>>;
  BlessMarkdownPreview: {
    edit: string;
    done: string;
    write: string;
    split: string;
    preview: string;
    modes: string;
    editor: string;
    resize: string;
    toc: string;
    empty: string;
    stats: (words: number, minutes: number) => string;
    chapter: (n: number) => string;
    intro: string;
    copyLink: string;
    copied: string;
    copyFailed: string;
    enlarge: (alt: string) => string;
    anchor: (title: string) => string;
    note: string;
    tip: string;
    important: string;
    warning: string;
    caution: string;
  };
  BlessMarquee: Required<NonNullable<Partial<{ play: string; pause: string }> | undefined>>;
  BlessMeasureConverter: Required<
    NonNullable<
      | Partial<
          Record<BlessMeasureKind, string> & {
            kind: string;
            amount: string;
            from: string;
            to: string;
            swap: string;
            cup: string;
            kelvin: string;
          }
        >
      | undefined
    >
  >;
  BlessMedicationSchedule: Required<
    NonNullable<
      | Partial<{
          title: string;
          late: string;
          taken: (done: number, total: number) => string;
          mark: (medicine: string, time: string) => string;
        }>
      | undefined
    >
  >;
  BlessMessageFeedback: { copyFailed?: string } & Required<
    NonNullable<
      | Partial<{
          good: string;
          bad: string;
          copy: string;
          copied: string;
          retry: string;
          ask: string;
          note: string;
          send: string;
          cancel: string;
          thanks: string;
        }>
      | undefined
    >
  >;
  BlessLink: Required<NonNullable<Partial<{ newTab: string }> | undefined>>;
  BlessLanguageSwitcher: Required<NonNullable<Partial<{ label: string }> | undefined>>;
  BlessMiniPlayer: Required<
    NonNullable<
      | Partial<{
          title: string;
          play: string;
          pause: string;
          previous: string;
          next: string;
          open: string;
          position: string;
          time: (now: string, total: string) => string;
        }>
      | undefined
    >
  >;
  BlessModelPicker: Required<
    NonNullable<
      | Partial<{
          label: string;
          choose: string;
          speed: (level: number) => string;
          cost: (level: number) => string;
        }>
      | undefined
    >
  >;
  BlessNewsletterSignup: Required<
    NonNullable<
      | Partial<{
          label: string;
          button: string;
          done: string;
          invalid: string;
          privacy: string;
          policy: string;
        }>
      | undefined
    >
  >;
  BlessNodeGraph: Required<
    NonNullable<
      | Partial<{
          node: (label: string, to: string[], from: string[]) => string;
          linkFrom: (from: string) => string;
          linkTo: (from: string, to: string, exists: boolean) => string;
          linked: (from: string, to: string) => string;
          unlinked: (from: string, to: string) => string;
          refused: (from: string, to: string, why: "self" | "exists" | "cycle") => string;
          cancelled: string;
          removed: (label: string) => string;
          hint: string;
        }>
      | undefined
    >
  >;
  BlessNotificationInbox: Required<
    NonNullable<
      | Partial<{
          title: string;
          bell: (unread: number) => string;
          readAll: string;
          dismiss: string;
          empty: string;
          unread: string;
        }>
      | undefined
    >
  >;
  BlessNotificationPrefs: Required<
    NonNullable<
      | Partial<{
          title: string;
          event: string;
          all: (channel: string) => string;
          cell: (event: string, channel: string) => string;
        }>
      | undefined
    >
  >;
  BlessOeeGauge: Required<
    NonNullable<
      | Partial<{
          oee: string;
          availability: string;
          performance: string;
          quality: string;
          goal: (percent: string) => string;
          below: string;
        }>
      | undefined
    >
  >;
  BlessOnboardingChecklist: Required<
    NonNullable<
      | Partial<{
          progress: (done: number, total: number) => string;
          complete: string;
          dismiss: string;
        }>
      | undefined
    >
  >;
  BlessOpeningHours: Required<
    NonNullable<
      | Partial<{
          title: string;
          open: string;
          closed: string;
          closesAt: (time: string) => string;
          opensAt: (day: string, time: string) => string;
          today: string;
        }>
      | undefined
    >
  >;
  BlessOrderBook: Required<
    NonNullable<
      | Partial<{
          title: string;
          price: string;
          size: string;
          total: string;
          ask: string;
          bid: string;
          spread: (value: string, percent: string) => string;
        }>
      | undefined
    >
  >;
  BlessOrderHistory: Required<
    NonNullable<
      | Partial<
          Record<BlessOrderStatus, string> & {
            title: string;
            again: string;
            view: string;
            items: (count: number) => string;
            more: (count: number) => string;
          }
        >
      | undefined
    >
  >;
  BlessOrderList: Required<
    NonNullable<
      | Partial<{
          up: (position: number) => string;
          down: (position: number) => string;
          moved: (position: number, total: number) => string;
        }>
      | undefined
    >
  >;
  BlessOrderSummary: Required<
    NonNullable<
      | Partial<{
          title: string;
          subtotal: string;
          discount: string;
          shipping: string;
          free: string;
          tax: string;
          total: string;
          quantity: (n: number) => string;
        }>
      | undefined
    >
  >;
  BlessPaletteViewer: { copyFailed?: string } & Required<
    NonNullable<
      | Partial<{
          copy: (value: string) => string;
          copied: (value: string) => string;
          onWhite: string;
          onBlack: string;
        }>
      | undefined
    >
  >;
  BlessParallelCoordinates: Required<NonNullable<Partial<{ item: string }> | undefined>>;
  BlessPareto: Required<
    NonNullable<Partial<{ item: string; value: string; running: string }> | undefined>
  >;
  BlessPaymentSchedule: Required<
    NonNullable<
      | Partial<{
          title: string;
          number: string;
          month: string;
          payment: string;
          principal: string;
          interest: string;
          balance: string;
          paid: string;
          totals: (paid: string, interest: string) => string;
        }>
      | undefined
    >
  >;
  BlessPayslip: Required<
    NonNullable<
      | Partial<{
          title: string;
          employee: string;
          period: string;
          payDate: string;
          earnings: string;
          deductions: string;
          totalEarnings: string;
          totalDeductions: string;
          net: string;
        }>
      | undefined
    >
  >;
  BlessPaywall: Required<
    NonNullable<
      | Partial<{ title: string; body: string; subscribe: string; signIn: string; plans: string }>
      | undefined
    >
  >;
  BlessPermissionMatrix: Required<
    NonNullable<
      | Partial<{
          title: string;
          permission: string;
          all: (role: string) => string;
          cell: (role: string, permission: string) => string;
          locked: string;
        }>
      | undefined
    >
  >;
  BlessPhoneInput: Required<NonNullable<Partial<{ country: string; number: string }> | undefined>>;
  BlessPickList: Required<
    NonNullable<
      | Partial<{
          source: string;
          target: string;
          moveSelected: (to: string) => string;
          moveAll: (to: string) => string;
          moved: (count: number, to: string) => string;
        }>
      | undefined
    >
  >;
  BlessPickingList: Required<
    NonNullable<
      | Partial<{
          title: string;
          scan: string;
          progress: (picked: number, total: number) => string;
          done: string;
          unknown: (code: string) => string;
          tooMany: (name: string) => string;
          picked: (name: string, n: number, q: number) => string;
          add: (name: string) => string;
          remove: (name: string) => string;
        }>
      | undefined
    >
  >;
  BlessPictogram: Required<
    NonNullable<Partial<{ key: (unit: string, noun: string) => string }> | undefined>
  >;
  BlessPinPad: Required<
    NonNullable<
      | Partial<{
          pin: string;
          entered: (n: number, length: number) => string;
          delete: string;
          clear: string;
        }>
      | undefined
    >
  >;
  BlessPlaceSearch: Required<
    NonNullable<
      | Partial<{
          label: string;
          placeholder: string;
          searching: string;
          results: (n: number) => string;
          none: string;
          failed: string;
        }>
      | undefined
    >
  >;
  BlessPlayQueue: Required<
    NonNullable<
      | Partial<{
          now: string;
          next: string;
          empty: string;
          clear: string;
          play: (title: string) => string;
          remove: (title: string) => string;
          total: (count: number, time: string) => string;
        }>
      | undefined
    >
  >;
  BlessPoll: Required<
    NonNullable<Partial<{ vote: string; yours: string; votes: (n: number) => string }> | undefined>
  >;
  BlessPortfolioGrid: Required<
    NonNullable<Partial<{ filter: string; all: string; count: (n: number) => string }> | undefined>
  >;
  BlessPostComposer: Required<
    NonNullable<
      | Partial<{
          placeholder: string;
          left: (count: number) => string;
          over: (count: number) => string;
          image: string;
          poll: string;
          choice: (n: number) => string;
          addChoice: string;
          removeImage: (n: number) => string;
          post: string;
        }>
      | undefined
    >
  >;
  BlessPosterRow: Required<NonNullable<Partial<{ previous: string; next: string }> | undefined>>;
  BlessPresetRange: Required<
    NonNullable<
      | Partial<{
          presets: string;
          today: string;
          yesterday: string;
          last7: string;
          last30: string;
          thisMonth: string;
          lastMonth: string;
          none: string;
        }>
      | undefined
    >
  >;
  BlessPrice: Required<
    NonNullable<
      | Partial<{
          off: (percent: string) => string;
          sale: (now: string, was: string) => string;
          per: (price: string, unit: string) => string;
        }>
      | undefined
    >
  >;
  BlessPriceTicker: Required<NonNullable<Partial<{ title: string }> | undefined>>;
  BlessPricingTable: Required<
    NonNullable<
      | Partial<{
          period: string;
          monthly: string;
          yearly: string;
          perMonth: string;
          perYear: string;
          free: string;
          featured: string;
          choose: string;
          save: (pct: number) => string;
        }>
      | undefined
    >
  >;
  BlessProductCard: Required<
    NonNullable<
      | Partial<{ add: string; soldOut: string; rated: (value: string, count: number) => string }>
      | undefined
    >
  >;
  BlessProductionCounter: Required<
    NonNullable<
      | Partial<{
          title: string;
          good: string;
          scrap: string;
          addGood: string;
          addScrap: string;
          undo: string;
          target: (n: string) => string;
          yield: (percent: string) => string;
          said: (good: string, scrap: string) => string;
        }>
      | undefined
    >
  >;
  BlessProfileCard: Required<
    NonNullable<Partial<{ follow: string; following: string }> | undefined>
  >;
  BlessPromptInput: Required<
    NonNullable<
      | Partial<{
          label: string;
          placeholder: string;
          send: string;
          stop: string;
          attach: string;
          remove: string;
        }>
      | undefined
    >
  >;
  BlessPromptLibrary: Required<
    NonNullable<
      | Partial<{
          search: string;
          all: string;
          tags: string;
          list: string;
          none: string;
          preview: string;
          use: string;
          pick: string;
        }>
      | undefined
    >
  >;
  BlessPyramid: Required<
    NonNullable<Partial<{ left: string; right: string; row: string }> | undefined>
  >;
  BlessQualityCheck: Required<
    NonNullable<
      | Partial<{
          title: string;
          pass: string;
          fail: string;
          inLimits: string;
          outLimits: string;
          limits: (low: string, high: string) => string;
          summary: (passed: number, done: number, total: number) => string;
          ok: string;
          notOk: string;
          submit: string;
        }>
      | undefined
    >
  >;
  BlessQueryBuilder: Required<
    NonNullable<
      | Partial<{
          group: string;
          match: string;
          all: string;
          any: string;
          field: string;
          op: string;
          value: string;
          addRule: string;
          addGroup: string;
          remove: string;
          removeGroup: string;
          eq: string;
          neq: string;
          contains: string;
          starts: string;
          lt: string;
          lte: string;
          gt: string;
          gte: string;
          empty: string;
          notEmpty: string;
          before: string;
          onOrBefore: string;
          after: string;
          onOrAfter: string;
        }>
      | undefined
    >
  >;
  BlessQuestionnaire: Required<
    NonNullable<
      | Partial<{ next: string; previous: string; skip: string; submit: string; required: string }>
      | undefined
    >
  >;
  BlessQuiz: Required<
    NonNullable<
      | Partial<{
          check: string;
          next: string;
          finish: string;
          restart: string;
          right: string;
          wrong: (answer: string) => string;
          progress: (n: number, total: number) => string;
          score: (right: number, total: number) => string;
        }>
      | undefined
    >
  >;
  BlessQuotaUsage: Required<
    NonNullable<
      | Partial<{ of: (used: string, limit: string) => string; almost: string; full: string }>
      | undefined
    >
  >;
  BlessRangeCalendar: Required<
    NonNullable<
      | Partial<{
          prev: string;
          next: string;
          clear: string;
          summary: (days: number, blocks: number) => string;
          selected: (day: string) => string;
          cleared: (day: string) => string;
          hint: string;
        }>
      | undefined
    >
  >;
  BlessRangeChart: Required<
    NonNullable<Partial<{ item: string; low: string; high: string; value: string }> | undefined>
  >;
  BlessReactions: Required<
    NonNullable<
      | Partial<{ add: string; group: string; reaction: (emoji: string, count: number) => string }>
      | undefined
    >
  >;
  BlessReadMore: Required<NonNullable<Partial<{ more: string; less: string }> | undefined>>;
  BlessReadReceipt: Required<
    NonNullable<
      | Partial<
          Record<BlessReceiptStatus, string> & { retry: string; readBy: (names: string) => string }
        >
      | undefined
    >
  >;
  BlessReadingProgress: Required<
    NonNullable<Partial<{ label: string; left: (minutes: number) => string }> | undefined>
  >;
  BlessReasoning: Required<
    NonNullable<
      Partial<{ thinking: string; thought: (seconds: number) => string; done: string }> | undefined
    >
  >;
  BlessRecurrencePicker: Required<
    NonNullable<
      | Partial<{
          every: string;
          unit: (freq: BlessRepeatFreq, n: number) => string;
          on: string;
          ends: string;
          never: string;
          after: string;
          times: string;
          onDate: string;
          summary: (parts: { every: string; days: string; end: string }) => string;
          everyUnit: (n: number, unit: string) => string;
          endCount: (n: number) => string;
          endUntil: (date: string) => string;
        }>
      | undefined
    >
  >;
  BlessRelatedArticles: Required<
    NonNullable<Partial<{ title: string; read: (minutes: number) => string }> | undefined>
  >;
  BlessReportDialog: Required<
    NonNullable<
      | Partial<{
          title: (subject: string) => string;
          why: string;
          note: string;
          send: string;
          cancel: string;
          missing: string;
          thanks: string;
          thanksBody: string;
          close: string;
        }>
      | undefined
    >
  >;
  BlessRequestInspector: Required<
    NonNullable<
      | Partial<{
          headers: string;
          request: string;
          response: string;
          requestHeaders: string;
          responseHeaders: string;
          noBody: string;
          ok: string;
          redirect: string;
          clientError: string;
          serverError: string;
        }>
      | undefined
    >
  >;
  BlessReturnRequest: Required<
    NonNullable<
      | Partial<{
          items: string;
          quantity: (name: string) => string;
          reason: string;
          pick: string;
          note: string;
          refund: string;
          submit: string;
          missing: string;
        }>
      | undefined
    >
  >;
  BlessReviewSummary: Required<
    NonNullable<
      | Partial<{
          average: (score: string) => string;
          reviews: (count: number) => string;
          level: (stars: number, count: number) => string;
        }>
      | undefined
    >
  >;
  BlessRoomBooking: Required<
    NonNullable<
      | Partial<{
          caption: string;
          room: string;
          seats: (n: number) => string;
          free: (room: string, time: string) => string;
          busy: string;
          pick: string;
          chosen: (room: string, start: string, end: string) => string;
          book: string;
        }>
      | undefined
    >
  >;
  BlessRoseChart: Required<NonNullable<Partial<{ item: string; value: string }> | undefined>>;
  BlessRouteSteps: Required<
    NonNullable<
      Partial<{ route: string; total: (distance: string, time: string) => string }> | undefined
    >
  >;
  BlessRsvp: Required<
    NonNullable<
      | Partial<
          Record<BlessRsvpAnswer, string> & {
            question: string;
            you: string;
            goingCount: (n: number) => string;
          }
        >
      | undefined
    >
  >;
  BlessRuleBuilder: Required<
    NonNullable<
      | Partial<{
          when: string;
          if: string;
          then: string;
          pick: string;
          addIf: string;
          addThen: string;
          remove: (what: string) => string;
          save: string;
          preview: string;
          sentence: (when: string, ifs: string, thens: string) => string;
          and: string;
        }>
      | undefined
    >
  >;
  BlessRunTrace: Required<
    NonNullable<
      | Partial<
          Record<BlessTraceStatus, string> & {
            summary: (steps: number, time: string, errors: number) => string;
            input: string;
            output: string;
          }
        >
      | undefined
    >
  >;
  BlessSankey: Required<
    NonNullable<Partial<{ from: string; to: string; value: string }> | undefined>
  >;
  BlessSavedForm: Required<
    NonNullable<
      | Partial<{
          found: (time: string) => string;
          resume: string;
          restart: string;
          saved: (time: string) => string;
          later: string;
          send: string;
        }>
      | undefined
    >
  >;
  BlessScatterChart: Required<
    NonNullable<Partial<{ point: string; group: string; size: string }> | undefined>
  >;
  BlessSceneButtons: Required<
    NonNullable<Partial<{ title: string; started: (name: string) => string }> | undefined>
  >;
  BlessScheduler: Required<
    NonNullable<
      | Partial<{
          prev: string;
          next: string;
          today: string;
          add: string;
          remove: string;
          title: string;
          newEvent: string;
          eventName: (title: string, day: string, from: string, to: string) => string;
          moved: (title: string, day: string, from: string, to: string) => string;
          added: (title: string) => string;
          removed: (title: string) => string;
          hint: string;
        }>
      | undefined
    >
  >;
  BlessSearchResults: Required<
    NonNullable<
      | Partial<{
          count: (shown: string, total: string, query: string) => string;
          none: (query: string) => string;
          tips: string;
          sort: string;
          didYouMean: string;
        }>
      | undefined
    >
  >;
  BlessSeatPicker: Required<
    NonNullable<
      | Partial<{
          stage: string;
          free: string;
          taken: string;
          chosen: string;
          seat: (row: string, number: string, zone: string, price: string) => string;
          summary: (count: number, total: string) => string;
        }>
      | undefined
    >
  >;
  BlessSelectionToolbar: Required<NonNullable<Partial<{ label: string }> | undefined>>;
  BlessShareAccess: { copyFailed?: string } & Required<
    NonNullable<
      | Partial<
          Record<BlessAccessRole | "owner", string> & {
            email: string;
            newRole: string;
            invite: string;
            people: string;
            remove: string;
            roleFor: (name: string) => string;
            removeFor: (name: string) => string;
            general: string;
            restricted: string;
            anyone: string;
            restrictedHint: string;
            anyoneHint: (role: string) => string;
            copy: string;
            copied: string;
          }
        >
      | undefined
    >
  >;
  BlessShareBar: { copyFailed?: string } & Required<
    NonNullable<Partial<{ title: string; share: string; copy: string; copied: string }> | undefined>
  >;
  BlessShiftHandover: Required<
    NonNullable<
      | Partial<
          Record<BlessIssueLevel, string> & {
            issues: string;
            open: (count: number) => string;
            close: (text: string) => string;
            acknowledge: string;
            readBy: (name: string) => string;
            owner: (name: string) => string;
          }
        >
      | undefined
    >
  >;
  BlessShipmentTracker: Required<
    NonNullable<
      | Partial<
          Record<"out" | "shipped" | "delivered" | "ordered" | "packed", string> & {
            title: string;
            latest: string;
            history: string;
            tracking: string;
            done: string;
            current: string;
          }
        >
      | undefined
    >
  >;
  BlessShortcutRecorder: Required<
    NonNullable<
      | Partial<{
          button: (label: string, combo: string) => string;
          pressKeys: string;
          recording: string;
          set: (combo: string) => string;
          needsModifier: (combo: string) => string;
          usedBy: (combo: string, by: string) => string;
          taken: (combo: string) => string;
        }>
      | undefined
    >
  >;
  BlessShortcutSheet: Required<
    NonNullable<Partial<{ search: string; none: string; or: string }> | undefined>
  >;
  BlessSkuField: Required<
    NonNullable<
      | Partial<{ hint: string; valid: string; invalid: string; scanned: (code: string) => string }>
      | undefined
    >
  >;
  BlessSlaTimer: Required<
    NonNullable<
      | Partial<{
          left: (time: string) => string;
          over: (time: string) => string;
          met: string;
          atRisk: string;
          time: (h: number, m: number) => string;
        }>
      | undefined
    >
  >;
  BlessSleepChart: Required<
    NonNullable<
      | Partial<
          Record<BlessSleepStage, string> & {
            title: string;
            total: (time: string) => string;
            hours: (h: number, m: number) => string;
          }
        >
      | undefined
    >
  >;
  BlessSliderCaptcha: Required<
    NonNullable<Partial<{ slide: string; verified: string; failed: string }> | undefined>
  >;
  BlessSlopeChart: Required<
    NonNullable<Partial<{ start: string; end: string; item: string; change: string }> | undefined>
  >;
  BlessSlotPicker: Required<
    NonNullable<
      Partial<{ morning: string; afternoon: string; evening: string; none: string }> | undefined
    >
  >;
  BlessSmallMultiples: Required<
    NonNullable<Partial<{ item: string; scale: (lo: string, hi: string) => string }> | undefined>
  >;
  BlessSortable: Required<
    NonNullable<
      | Partial<{
          grip: (index: number) => string;
          grabbed: (index: number, total: number) => string;
          moved: (position: number, total: number) => string;
          sent: (list: string, position: number, total: number) => string;
          dropped: (position: number, total: number) => string;
          cancelled: string;
          hint: string;
          groupHint: string;
          roleDescription: string;
        }>
      | undefined
    >
  >;
  BlessSources: Required<NonNullable<Partial<{ title: string }> | undefined>>;
  BlessSpoiler: Required<
    NonNullable<Partial<{ show: string; showAbout: (hint: string) => string }> | undefined>
  >;
  BlessStat: Required<NonNullable<Partial<{ up: string; down: string; flat: string }> | undefined>>;
  BlessStepper: Required<
    NonNullable<Partial<{ next: string; prev: string; finish: string }> | undefined>
  >;
  BlessStickyBoard: Required<
    NonNullable<
      | Partial<{
          board: string;
          add: string;
          note: (n: number) => string;
          move: string;
          color: string;
          remove: string;
        }>
      | undefined
    >
  >;
  BlessStockLevels: Required<
    NonNullable<
      | Partial<
          Record<BlessStockState, string> & {
            title: string;
            sku: string;
            item: string;
            location: string;
            onHand: string;
            reserved: string;
            available: string;
            reorder: string;
            state: string;
            onlyLow: string;
            count: (low: number, total: number) => string;
          }
        >
      | undefined
    >
  >;
  BlessStoreLocator: Required<
    NonNullable<
      | Partial<{
          title: string;
          search: string;
          open: string;
          closed: string;
          directions: string;
          call: string;
          none: string;
          away: (distance: string) => string;
        }>
      | undefined
    >
  >;
  BlessStories: Required<
    NonNullable<
      | Partial<{
          title: string;
          open: (name: string) => string;
          new: string;
          previous: string;
          next: string;
          pause: string;
          play: string;
          progress: (n: number, total: number) => string;
        }>
      | undefined
    >
  >;
  BlessStreamgraph: Required<NonNullable<Partial<{ step: string }> | undefined>>;
  BlessSuggestions: Required<NonNullable<Partial<{ label: string }> | undefined>>;
  BlessSunburst: Required<
    NonNullable<Partial<{ part: string; value: string; share: string; total: string }> | undefined>
  >;
  BlessSwipeDeck: Required<
    NonNullable<Partial<Record<"empty" | "undo" | BlessSwipeDecision, string>> | undefined>
  >;
  BlessSystemStatus: Required<
    NonNullable<
      | Partial<
          Record<BlessServiceState, string> & {
            title: string;
            all: string;
            summary: (state: string) => string;
            updated: (when: string) => string;
          }
        >
      | undefined
    >
  >;
  BlessTaskList: Required<
    NonNullable<
      | Partial<{
          title: string;
          add: string;
          late: string;
          due: (date: string) => string;
          subtasks: (done: number, total: number) => string;
        }>
      | undefined
    >
  >;
  BlessTeamGrid: Required<NonNullable<Partial<{ of: (name: string) => string }> | undefined>>;
  BlessTerminal: Required<
    NonNullable<Partial<{ output: string; command: string; error: string }> | undefined>
  >;
  BlessTestimonials: Required<
    NonNullable<
      | Partial<{
          title: string;
          prev: string;
          next: string;
          position: (n: number, total: number) => string;
          rating: (stars: number) => string;
        }>
      | undefined
    >
  >;
  BlessThermostat: Required<
    NonNullable<
      | Partial<
          Record<BlessThermostatMode, string> & {
            title: string;
            target: string;
            now: (t: string) => string;
            lower: string;
            higher: string;
            heating: (t: string) => string;
            cooling: (t: string) => string;
            holding: (t: string) => string;
            stopped: string;
          }
        >
      | undefined
    >
  >;
  BlessThread: Required<NonNullable<Partial<{ replies: (n: number) => string }> | undefined>>;
  BlessTicket: Required<
    NonNullable<
      | Partial<{
          date: string;
          time: string;
          venue: string;
          seat: string;
          holder: string;
          code: string;
        }>
      | undefined
    >
  >;
  BlessTicketView: Required<
    NonNullable<
      | Partial<
          Record<BlessTicketStatus, string> &
            Record<BlessTicketPriority, string> & {
              status: string;
              priority: string;
              reply: string;
              note: string;
              send: string;
              addNote: string;
              internal: string;
              placeholder: string;
            }
        >
      | undefined
    >
  >;
  BlessTimeTracker: Required<
    NonNullable<
      | Partial<{
          task: string;
          start: string;
          stop: string;
          remove: (task: string) => string;
          total: string;
          untitled: string;
          duration: (h: number, m: number) => string;
        }>
      | undefined
    >
  >;
  BlessTimer: Required<
    NonNullable<
      | Partial<{
          start: string;
          resume: string;
          pause: string;
          reset: string;
          finished: string;
          round: (round: number, rounds: number) => string;
        }>
      | undefined
    >
  >;
  BlessTokenCost: Required<
    NonNullable<
      | Partial<{
          caption: (model?: string | undefined) => string;
          kind: string;
          tokens: string;
          price: string;
          cost: string;
          input: string;
          cached: string;
          output: string;
          total: string;
        }>
      | undefined
    >
  >;
  BlessToolCall: Required<
    NonNullable<
      | Partial<{ running: string; done: string; error: string; input: string; output: string }>
      | undefined
    >
  >;
  BlessTour: Required<
    NonNullable<
      | Partial<{
          next: string;
          prev: string;
          done: string;
          skip: string;
          step: (number: number) => string;
        }>
      | undefined
    >
  >;
  BlessTransactionList: Required<
    NonNullable<
      Partial<{ title: string; pending: string; total: (sum: string) => string }> | undefined
    >
  >;
  BlessTranscript: Required<
    NonNullable<Partial<{ title: string; seek: (time: string) => string }> | undefined>
  >;
  BlessTreemap: Required<
    NonNullable<
      | Partial<{
          tile: (label: string, value: string, share: string, children: number) => string;
          path: string;
          up: string;
          hint: string;
        }>
      | undefined
    >
  >;
  BlessTrendList: Required<
    NonNullable<Partial<{ title: string; posts: (count: string) => string }> | undefined>
  >;
  BlessTypeScale: Required<
    NonNullable<Partial<{ title: string; size: string; line: string }> | undefined>
  >;
  BlessTypingIndicator: Required<
    NonNullable<
      | Partial<{
          one: (name: string) => string;
          two: (a: string, b: string) => string;
          many: (name: string, more: number) => string;
        }>
      | undefined
    >
  >;
  BlessUnitConverter: Required<
    NonNullable<
      | Partial<{
          amount: string;
          from: string;
          to: string;
          swap: string;
          result: string;
          split: string;
        }>
      | undefined
    >
  >;
  BlessUploader: Required<
    NonNullable<
      | Partial<{
          clear: string;
          upload: string;
          tooLarge: string;
          failed: string;
          uploaded: (name: string) => string;
          failedFile: (name: string, why: string) => string;
          cancel: (name: string) => string;
          remove: (name: string) => string;
        }>
      | undefined
    >
  >;
  BlessUptimeBar: Required<
    NonNullable<
      | Partial<{
          summary: (percent: string, periods: number) => string;
          up: string;
          degraded: string;
          down: string;
          none: string;
        }>
      | undefined
    >
  >;
  BlessVariantPicker: Required<NonNullable<Partial<{ soldOut: string }> | undefined>>;
  BlessVenn: Required<
    NonNullable<
      | Partial<{
          part: string;
          count: string;
          only: (name: string) => string;
          and: (names: string[]) => string;
        }>
      | undefined
    >
  >;
  BlessVersionHistory: Required<
    NonNullable<
      | Partial<{
          title: string;
          current: string;
          restore: string;
          changes: (added: number, removed: number) => string;
        }>
      | undefined
    >
  >;
  BlessVitalsPanel: Required<
    NonNullable<
      | Partial<{
          title: string;
          low: string;
          high: string;
          normal: string;
          range: (low: string, high: string) => string;
        }>
      | undefined
    >
  >;
  BlessVoiceInput: Required<
    NonNullable<
      | Partial<{
          start: string;
          stop: string;
          listening: string;
          stopped: string;
          unsupported: string;
          denied: string;
        }>
      | undefined
    >
  >;
  BlessWaterfallChart: Required<
    NonNullable<Partial<{ step: string; change: string; total: string }> | undefined>
  >;
  BlessWeatherForecast: Required<
    NonNullable<
      | Partial<
          Record<BlessWeather, string> & {
            feelsLike: string;
            humidity: string;
            wind: string;
            days: string;
            rainOf: (pct: string) => string;
            range: (low: string, high: string) => string;
          }
        >
      | undefined
    >
  >;
  BlessWebhookLog: Required<
    NonNullable<
      | Partial<{
          title: string;
          pending: string;
          ok: string;
          failed: string;
          retry: string;
          request: string;
          response: string;
          empty: string;
        }>
      | undefined
    >
  >;
  BlessWishlistButton: Required<
    NonNullable<
      | Partial<{
          save: (name: string) => string;
          added: (name: string) => string;
          removed: (name: string) => string;
        }>
      | undefined
    >
  >;
  BlessWorkInstructions: Required<
    NonNullable<
      | Partial<{
          title: string;
          step: (n: number, total: number) => string;
          back: string;
          next: string;
          finish: string;
          caution: string;
        }>
      | undefined
    >
  >;
  BlessWorkOrderCard: Required<
    NonNullable<
      | Partial<
          Record<BlessWorkOrderState, string> & {
            start: string;
            pause: string;
            resume: string;
            finish: string;
            due: (time: string) => string;
            progress: (done: string, target: string) => string;
          }
        >
      | undefined
    >
  >;
  BlessWorkoutLog: Required<
    NonNullable<
      | Partial<{
          set: string;
          last: string;
          weight: string;
          reps: string;
          done: string;
          add: string;
          remove: (n: number) => string;
          volume: (total: string) => string;
          field: (what: string, n: number) => string;
        }>
      | undefined
    >
  >;
  BlessActionSheet: Required<NonNullable<Partial<{ cancel: string }> | undefined>>;
  BlessAlert: Required<NonNullable<Partial<{ close: string }> | undefined>>;
  BlessAlertDialog: Required<NonNullable<Partial<{ confirm: string; cancel: string }> | undefined>>;
  BlessAttachment: Required<NonNullable<Partial<{ remove: string; error: string }> | undefined>>;
  BlessAudioPlayer: Required<
    NonNullable<
      | Partial<{ play: string; seek: string; time: (now: string, total: string) => string }>
      | undefined
    >
  >;
  BlessBanner: Required<NonNullable<Partial<{ close: string }> | undefined>>;
  BlessBottomTabs: Required<NonNullable<Partial<{ badge: string }> | undefined>>;
  BlessBubble: Required<NonNullable<Partial<{ more: string; less: string }> | undefined>>;
  BlessCarousel: Required<
    NonNullable<Partial<{ prev: string; next: string; pause: string; dots: string }> | undefined>
  >;
  BlessChip: Required<NonNullable<Partial<{ remove: string }> | undefined>>;
  BlessCombobox: Required<
    NonNullable<
      Partial<{ remove: (name: string) => string; create: (name: string) => string }> | undefined
    >
  >;
  BlessConfirmPopup: Required<
    NonNullable<Partial<{ confirm: string; cancel: string }> | undefined>
  >;
  BlessDatePicker: Required<NonNullable<Partial<{ clear: string }> | undefined>>;
  BlessDiff: {
    changes: string;
    before: string;
    after: string;
    added: string;
    removed: string;
    summary: (added: number, removed: number) => string;
    expand: (count: number) => string;
  };
  BlessDrawer: Required<NonNullable<Partial<{ close: string }> | undefined>>;
  BlessFileInput: Required<NonNullable<Partial<{ remove: (name: string) => string }> | undefined>>;
  BlessGallery: Required<NonNullable<Partial<{ prev: string; next: string }> | undefined>>;
  BlessInfiniteScroll: Required<NonNullable<Partial<{ more: string }> | undefined>>;
  BlessInplace: Required<NonNullable<Partial<{ close: string }> | undefined>>;
  BlessJsonViewer: {
    root: string;
    more: (count: number) => string;
    circular: string;
  };
  BlessMessageScroller: Required<NonNullable<Partial<{ jump: string }> | undefined>>;
  BlessModal: Required<NonNullable<Partial<{ close: string }> | undefined>>;
  BlessNovelBox: Required<NonNullable<Partial<{ next: string; skip: string }> | undefined>>;
  BlessPagination: Required<
    NonNullable<Partial<{ prev: string; next: string; page: (page: number) => string }> | undefined>
  >;
  BlessPaletteToggle: Required<NonNullable<Partial<{ palette: string }> | undefined>>;
  BlessResizable: { resize: string };
  BlessPasswordMeter: {
    length: string;
    mixedCase: string;
    number: string;
    symbol: string;
    weak: string;
    fair: string;
    good: string;
    strong: string;
    met: string;
    unmet: string;
    none: string;
    strength: (level: string) => string;
  };
  BlessPasswordInput: Required<NonNullable<Partial<{ show: string }> | undefined>>;
  BlessPullToRefresh: Required<NonNullable<Partial<{ refreshing: string }> | undefined>>;
  BlessSheet: Required<NonNullable<Partial<{ close: string }> | undefined>>;
  BlessSignaturePad: Required<NonNullable<Partial<{ clear: string }> | undefined>>;
  BlessSplash: Required<NonNullable<Partial<{ skip: string }> | undefined>>;
  BlessSplitButton: Required<NonNullable<Partial<{ menu: string }> | undefined>>;
  BlessSplitView: Required<NonNullable<Partial<{ back: string }> | undefined>>;
  BlessStage: Required<NonNullable<Partial<{ menu: string }> | undefined>>;
  BlessSteps: Required<
    NonNullable<Partial<{ go: (number: number, label: string) => string }> | undefined>
  >;
  BlessThemeToggle: Required<
    NonNullable<
      | Partial<{
          theme: string;
          light: string;
          system: string;
          dark: string;
          golden: string;
          darkTheme: string;
        }>
      | undefined
    >
  >;
  BlessToaster: Required<NonNullable<Partial<{ close: string }> | undefined>>;
};
