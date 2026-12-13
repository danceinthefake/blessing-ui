<template>
  <div ref="root" class="bless-uploader">
    <BlessFileInput
      v-model="picked"
      :accept
      :multiple
      :label
      :hint
      :list="false"
      @update:model-value="onPick"
    />
    <ul role="list" v-if="queue.length" ref="list" class="bless-uploader__list">
      <li
        v-for="it in queue"
        :key="it.id"
        class="bless-uploader__item"
        :class="`bless-uploader__item--${it.status}`"
      >
        <span class="bless-uploader__name">{{ it.file.name }}</span>
        <span class="bless-uploader__meta">{{
          it.error ??
          (it.status === "done"
            ? "done"
            : it.status === "uploading"
              ? `${Math.round(it.progress)}%`
              : fileSize(it.file.size))
        }}</span>
        <BlessProgress
          v-if="it.status === 'uploading'"
          :value="it.progress"
          size="sm"
          class="bless-uploader__bar"
        />
        <!-- one button that changes its job, so cancelling doesn't swap the focused element out -->
        <button
          type="button"
          class="bless-uploader__x"
          :aria-label="(it.status === 'uploading' ? text.cancel : text.remove)(it.file.name)"
          @click="it.status === 'uploading' ? cancel(it) : remove(it)"
        >
          ×
        </button>
      </li>
    </ul>
    <span class="bless-uploader__live bless-sr" aria-live="polite">{{ live }}</span>
    <div v-if="queue.length" class="bless-uploader__actions">
      <slot name="actions" :start :clear :queue>
        <BlessButton size="sm" variant="outline" @click="clear">{{ text.clear }}</BlessButton>
        <BlessButton
          v-if="!auto"
          size="sm"
          :disabled="!queue.some((i) => i.status === 'queued')"
          @click="start"
          >{{ text.upload }}</BlessButton
        >
      </slot>
    </div>
  </div>
</template>

<script setup lang="ts">
import { useLabelPack } from "../composables/useLabels";
import "./sr.css";
import { computed, nextTick, onBeforeUnmount, ref } from "vue";
import { fileSize } from "../composables/fileSize";
import BlessButton from "./BlessButton.vue";
import BlessFileInput from "./BlessFileInput.vue";
import BlessProgress from "./BlessProgress.vue";

defineOptions({ name: "BlessUploader" });
const pack = useLabelPack("BlessUploader");

export interface BlessUpload {
  id: number;
  file: File;
  progress: number;
  status: "queued" | "uploading" | "done" | "error" | "cancelled";
  error?: string;
  xhr?: XMLHttpRequest;
}

const props = withDefaults(
  defineProps<{
    /** POST target; omit to handle uploads yourself via the `upload` event */
    url?: string;
    /** form field name */
    field?: string;
    headers?: Record<string, string>;
    accept?: string;
    multiple?: boolean;
    /** start as soon as files are picked */
    auto?: boolean;
    maxSize?: number;
    label?: string;
    hint?: string;
    /** button text, item buttons and the messages said as files finish */
    labels?: Partial<{
      clear: string;
      upload: string;
      tooLarge: string;
      failed: string;
      uploaded: (name: string) => string;
      failedFile: (name: string, why: string) => string;
      cancel: (name: string) => string;
      remove: (name: string) => string;
    }>;
  }>(),
  {
    field: "file",
    multiple: true,
    auto: false,
    label: "Drop files here or click to browse",
  },
);
const text = computed(() => ({
  clear: "Clear",
  upload: "Upload",
  tooLarge: "Too large",
  failed: "Upload failed",
  uploaded: (n: string) => `${n} uploaded`,
  failedFile: (n: string, why: string) => `${n}: ${why}`,
  cancel: (n: string) => `Cancel ${n}`,
  remove: (n: string) => `Remove ${n}`,
  ...pack(),
  ...props.labels,
}));
const emit = defineEmits<{
  /** fires per file when `url` is not set: call `progress(n)` then `done()` / `fail(msg)` */
  upload: [
    item: BlessUpload,
    progress: (n: number) => void,
    done: () => void,
    fail: (msg?: string) => void,
  ];
  finish: [item: BlessUpload];
  error: [item: BlessUpload];
}>();
const queue = ref<BlessUpload[]>([]);
const picked = ref<File[]>([]);
let seq = 0;
const live = ref(""); // finished and failed uploads are announced; progress ticks are not

function onPick(files: File[]) {
  for (const f of files) {
    if (props.maxSize && f.size > props.maxSize) {
      queue.value.push({
        id: ++seq,
        file: f,
        progress: 0,
        status: "error",
        error: text.value.tooLarge,
      });
      continue;
    }
    queue.value.push({ id: ++seq, file: f, progress: 0, status: "queued" });
  }
  picked.value = [];
  if (props.auto) start();
}
function send(item: BlessUpload) {
  item.status = "uploading";
  // the upload of the consumer can end after a person cancelled it
  const active = () => item.status === "uploading";
  const progress = (n: number) => {
    if (active()) item.progress = Math.max(0, Math.min(100, n));
  };
  const done = () => {
    if (!active()) return;
    item.status = "done";
    item.progress = 100;
    live.value = text.value.uploaded(item.file.name);
    emit("finish", item);
  };
  const fail = (msg?: string) => {
    if (!active()) return;
    item.status = "error";
    item.error = msg ?? text.value.failed;
    live.value = text.value.failedFile(item.file.name, item.error);
    emit("error", item);
  };
  if (!props.url) return void emit("upload", item, progress, done, fail);
  const xhr = new XMLHttpRequest();
  item.xhr = xhr;
  xhr.open("POST", props.url);
  for (const [k, v] of Object.entries(props.headers ?? {})) xhr.setRequestHeader(k, v);
  xhr.upload.onprogress = (e) => e.lengthComputable && progress((e.loaded / e.total) * 100);
  xhr.onload = () => (xhr.status < 400 ? done() : fail(`HTTP ${xhr.status}`));
  xhr.onerror = () => fail();
  xhr.onabort = () => (item.status = "cancelled");
  const fd = new FormData();
  fd.append(props.field, item.file);
  xhr.send(fd);
}
const start = () => queue.value.filter((i) => i.status === "queued").forEach(send);
const cancel = (item: BlessUpload) => (item.xhr ? item.xhr.abort() : (item.status = "cancelled"));
const root = ref<HTMLElement>();
const list = ref<HTMLElement>();
// the row goes with the focused ×: hand focus to the next row's ×, or back to the picker
async function remove(item: BlessUpload) {
  const at = queue.value.indexOf(item);
  if (item.status === "uploading") cancel(item);
  queue.value = queue.value.filter((i) => i !== item);
  await nextTick();
  const xs = list.value?.querySelectorAll<HTMLButtonElement>(".bless-uploader__x") ?? [];
  (
    xs[Math.min(at, xs.length - 1)] ?? root.value?.querySelector<HTMLElement>("input[type=file]")
  )?.focus();
}
const clear = () => (queue.value = queue.value.filter((i) => i.status === "uploading"));
// a request outlives the component unless it is stopped
onBeforeUnmount(() => queue.value.forEach((i) => i.status === "uploading" && i.xhr?.abort()));
defineExpose({ start, clear, queue });
</script>

<style>
.bless-uploader {
  display: flex;
  flex-direction: column;
  gap: var(--bless-space-2);
  font-family: var(--bless-font-sans);
  color: var(--bless-color-text);
}
.bless-uploader__list {
  margin: 0;
  padding: 0;
  list-style: none;
}
.bless-uploader__item {
  border-radius: var(--bless-radius);
  display: grid;
  grid-template-columns: 1fr auto 24px;
  align-items: center;
  gap: 2px var(--bless-space-2);
  padding: var(--bless-space-2) 0;
  border-bottom: var(--bless-border-width) solid var(--bless-color-border);
  font-size: var(--bless-text-sm);
}
.bless-uploader__name {
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
}
.bless-uploader__meta {
  font-size: var(--bless-text-xs);
  color: var(--bless-color-text-muted);
  font-variant-numeric: tabular-nums;
}
/* "done" in ink: the success colour is a fill, too pale to read as small text */
.bless-uploader__item--done .bless-uploader__meta {
  color: var(--bless-color-text);
}
.bless-uploader__item--error .bless-uploader__meta {
  color: var(--bless-color-danger-text);
}
.bless-uploader__item--cancelled {
  opacity: 0.5;
}
.bless-uploader__bar {
  grid-column: 1 / -1;
}
.bless-uploader__x {
  min-width: 24px;
  min-height: 24px;
  border: 0;
  background: none;
  color: var(--bless-color-text-muted);
  font: inherit;
  font-size: var(--bless-text-md);
  cursor: pointer;
  transition: opacity var(--bless-duration-slow) var(--bless-ease-in-out);
}
.bless-uploader__x:hover {
  background: var(--bless-color-hover);
  color: var(--bless-color-text);
}
.bless-uploader__actions {
  display: flex;
  justify-content: flex-end;
  gap: var(--bless-space-2);
}
</style>
