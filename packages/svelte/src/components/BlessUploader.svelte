<script module lang="ts">
  import type { BlessExpressionOptions } from "../runes/useExpression.svelte";
  import type { Snippet } from "svelte";

  export interface BlessUpload {
    id: number;
    file: File;
    progress: number;
    status: "queued" | "uploading" | "done" | "error" | "cancelled";
    error?: string;
    xhr?: XMLHttpRequest;
  }

  export interface BlessUploaderProps extends BlessExpressionOptions {
    url?: string;
    field?: string;
    headers?: Record<string, string>;
    accept?: string;
    multiple?: boolean;
    auto?: boolean;
    maxSize?: number;
    label?: string;
    hint?: string;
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
    class?: string;
    onupload?: (
      item: BlessUpload,
      progress: (n: number) => void,
      done: () => void,
      fail: (msg?: string) => void,
    ) => void;
    onfinish?: (item: BlessUpload) => void;
    onerror?: (item: BlessUpload) => void;
    actions?: Snippet<[{ start: () => void; clear: () => void; queue: BlessUpload[] }]>;
    [key: string]: unknown;
  }
</script>

<script lang="ts">
  import { useExpressionFrame } from "../runes/useExpression.svelte";
  import "@blessing-ui/core/styles/component-expressions.css";
  import { tick } from "svelte";
  import { fileSize } from "@blessing-ui/core/utils/fileSize";
  import { useLabelPack } from "../runes/useLabels.svelte";
  import BlessButton from "./BlessButton.svelte";
  import BlessFileInput from "./BlessFileInput.svelte";
  import BlessProgress from "./BlessProgress.svelte";
  import "@blessing-ui/core/styles/components/BlessUploader.css";
  import "@blessing-ui/core/styles/sr.css";

  let {
    expression,
    expressionMotion,
    url,
    field = "file",
    headers,
    accept,
    multiple = true,
    auto = false,
    maxSize,
    label = "Drop files here or click to browse",
    hint,
    labels,
    class: className = "",
    onupload,
    onfinish,
    onerror,
    actions,
    ...rest
  }: BlessUploaderProps = $props();

  const expressionFrame = useExpressionFrame("panel", () => ({ expression, expressionMotion }));

  const pack = useLabelPack("BlessUploader");
  const text = $derived({
    clear: "Clear",
    upload: "Upload",
    tooLarge: "Too large",
    failed: "Upload failed",
    uploaded: (n: string) => `${n} uploaded`,
    failedFile: (n: string, why: string) => `${n}: ${why}`,
    cancel: (n: string) => `Cancel ${n}`,
    remove: (n: string) => `Remove ${n}`,
    ...(pack() as Partial<Record<string, unknown>>),
    ...labels,
  });

  let queue = $state<BlessUpload[]>([]);
  let picked = $state<File[]>([]);
  let seq = 0;
  let live = $state("");
  let root = $state<HTMLElement | undefined>();
  let list = $state<HTMLElement | undefined>();

  function onPick(files: File[]) {
    for (const f of files) {
      if (maxSize && f.size > maxSize) {
        queue = [
          ...queue,
          { id: ++seq, file: f, progress: 0, status: "error", error: text.tooLarge as string },
        ];
        continue;
      }
      queue = [...queue, { id: ++seq, file: f, progress: 0, status: "queued" }];
    }
    picked = [];
    if (auto) start();
  }

  function send(item: BlessUpload) {
    item.status = "uploading";
    const active = () => item.status === "uploading";
    const progress = (n: number) => {
      if (active()) item.progress = Math.max(0, Math.min(100, n));
    };
    const done = () => {
      if (!active()) return;
      item.status = "done";
      item.progress = 100;
      live = (text.uploaded as (n: string) => string)(item.file.name);
      onfinish?.(item);
    };
    const fail = (msg?: string) => {
      if (!active()) return;
      item.status = "error";
      item.error = msg ?? (text.failed as string);
      live = (text.failedFile as (n: string, why: string) => string)(item.file.name, item.error);
      onerror?.(item);
    };
    if (!url) {
      onupload?.(item, progress, done, fail);
      return;
    }
    const xhr = new XMLHttpRequest();
    item.xhr = xhr;
    xhr.open("POST", url);
    for (const [k, v] of Object.entries(headers ?? {})) xhr.setRequestHeader(k, v);
    xhr.upload.onprogress = (e) => e.lengthComputable && progress((e.loaded / e.total) * 100);
    xhr.onload = () => (xhr.status < 400 ? done() : fail(`HTTP ${xhr.status}`));
    xhr.onerror = () => fail();
    xhr.onabort = () => {
      item.status = "cancelled";
    };
    const fd = new FormData();
    fd.append(field, item.file);
    xhr.send(fd);
  }

  export function start() {
    queue.filter((i) => i.status === "queued").forEach(send);
  }

  function cancel(item: BlessUpload) {
    if (item.xhr) item.xhr.abort();
    else item.status = "cancelled";
  }

  export function clear() {
    queue = queue.filter((i) => i.status === "uploading");
  }

  export function getQueue() {
    return queue;
  }

  async function remove(item: BlessUpload) {
    const at = queue.indexOf(item);
    if (item.status === "uploading") cancel(item);
    queue = queue.filter((i) => i !== item);
    await tick();
    const xs = list?.querySelectorAll<HTMLButtonElement>(".bless-uploader__x") ?? [];
    (
      xs[Math.min(at, xs.length - 1)] ?? root?.querySelector<HTMLElement>("input[type=file]")
    )?.focus();
  }

  $effect(() => {
    return () => {
      for (const i of queue) {
        if (i.status === "uploading") i.xhr?.abort();
      }
    };
  });
</script>

<div
  bind:this={root}
  class={["bless-uploader", className].filter(Boolean).join(" ")}
  {...rest}
  {...expressionFrame()}
>
  <BlessFileInput
    bind:value={picked}
    {accept}
    {multiple}
    {label}
    {hint}
    list={false}
    onchange={onPick}
  />
  {#if queue.length}
    <ul bind:this={list} role="list" class="bless-uploader__list">
      {#each queue as it (it.id)}
        <li class={["bless-uploader__item", `bless-uploader__item--${it.status}`].join(" ")}>
          <span class="bless-uploader__name">{it.file.name}</span>
          <span class="bless-uploader__meta">
            {it.error ??
              (it.status === "done"
                ? "done"
                : it.status === "uploading"
                  ? `${Math.round(it.progress)}%`
                  : fileSize(it.file.size))}
          </span>
          {#if it.status === "uploading"}
            <BlessProgress value={it.progress} size="sm" class="bless-uploader__bar" />
          {/if}
          <button
            type="button"
            class="bless-uploader__x"
            aria-label={(it.status === "uploading"
              ? (text.cancel as (n: string) => string)
              : (text.remove as (n: string) => string))(it.file.name)}
            onclick={() => (it.status === "uploading" ? cancel(it) : remove(it))}
          >
            ×
          </button>
        </li>
      {/each}
    </ul>
  {/if}
  <span class="bless-uploader__live bless-sr" aria-live="polite">{live}</span>
  {#if queue.length}
    <div class="bless-uploader__actions">
      {#if actions}
        {@render actions({ start, clear, queue })}
      {:else}
        <BlessButton size="sm" variant="outline" onclick={clear}>{text.clear}</BlessButton>
        {#if !auto}
          <BlessButton
            size="sm"
            disabled={!queue.some((i) => i.status === "queued")}
            onclick={start}
          >
            {text.upload}
          </BlessButton>
        {/if}
      {/if}
    </div>
  {/if}
</div>
