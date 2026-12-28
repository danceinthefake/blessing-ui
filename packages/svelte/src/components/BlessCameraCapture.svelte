<script module lang="ts">
  import type { BlessExpressionOptions } from "../runes/useExpression.svelte";
  export interface BlessCameraCaptureLabels {
    start: string;
    capture: string;
    switch: string;
    retake: string;
    preview: string;
    photo: string;
    unavailable: string;
  }

  export interface BlessCameraCaptureProps extends BlessExpressionOptions {
    /** the camera to start with: `user` faces the person, `environment` faces away */
    facing?: "user" | "environment";
    /** the image type of the photo */
    type?: string;
    /** 0 to 1, for `image/jpeg` and `image/webp` */
    quality?: number;
    labels?: Partial<BlessCameraCaptureLabels>;
    class?: string;
    /** the photo, as soon as it is taken */
    oncapture?: (photo: Blob) => void;
    /** no camera, no permission */
    onerror?: (error: unknown) => void;
    [key: string]: unknown;
  }
</script>

<script lang="ts">
  import { useExpressionFrame } from "../runes/useExpression.svelte";
  import "@blessing-ui/core/styles/component-expressions.css";
  import { onDestroy, tick } from "svelte";
  import { useLabelPack } from "../runes/useLabels.svelte";
  import BlessButton from "./BlessButton.svelte";
  import "@blessing-ui/core/styles/components/BlessCameraCapture.css";

  let {
    expression,
    expressionMotion,
    facing = "user",
    type = "image/jpeg",
    quality = 0.9,
    labels,
    class: className = "",
    oncapture,
    onerror,
    ...rest
  }: BlessCameraCaptureProps = $props();

  const expressionFrame = useExpressionFrame("panel", () => ({ expression, expressionMotion }));

  const pack = useLabelPack("BlessCameraCapture");
  const text = $derived<BlessCameraCaptureLabels>({
    start: "Start camera",
    capture: "Take photo",
    switch: "Switch camera",
    retake: "Retake",
    preview: "Camera preview",
    photo: "Photo",
    unavailable: "The camera is not available",
    ...(pack() as Partial<BlessCameraCaptureLabels>),
    ...labels,
  });

  let status = $state<"idle" | "live" | "photo" | "unavailable">("idle");
  let facingOverride = $state<"user" | "environment" | undefined>(undefined);
  const activeFacing = $derived(facingOverride ?? facing);
  let cameras = $state(0);
  let video = $state<HTMLVideoElement>();
  let url = $state<string | undefined>(undefined);
  let stream: MediaStream | undefined;

  function release() {
    stream?.getTracks().forEach((t) => t.stop());
    stream = undefined;
  }

  async function start() {
    release();
    try {
      stream = await navigator.mediaDevices.getUserMedia({
        video: { facingMode: activeFacing },
        audio: false,
      });
    } catch (e) {
      status = "unavailable";
      onerror?.(e);
      return;
    }
    status = "live";
    await tick();
    if (video) {
      video.srcObject = stream;
      void video.play?.()?.catch(() => {});
    }
    // the labels and the count of cameras are known only after permission
    const devices = await navigator.mediaDevices.enumerateDevices?.().catch(() => []);
    cameras = (devices ?? []).filter((d) => d.kind === "videoinput").length;
  }

  function flip() {
    facingOverride = activeFacing === "user" ? "environment" : "user";
    void start();
  }

  function capture() {
    const v = video;
    if (!v) return;
    const c = document.createElement("canvas");
    c.width = v.videoWidth;
    c.height = v.videoHeight;
    c.getContext("2d")?.drawImage(v, 0, 0);
    c.toBlob(
      (blob) => {
        if (!blob) return;
        release();
        url = URL.createObjectURL(blob);
        status = "photo";
        oncapture?.(blob);
      },
      type,
      quality,
    );
  }

  function retake() {
    if (url) URL.revokeObjectURL(url);
    url = undefined;
    void start();
  }

  onDestroy(() => {
    release();
    if (url && typeof URL !== "undefined") URL.revokeObjectURL(url);
  });
</script>

<div
  class={["bless-camera", `bless-camera--${status}`, className].filter(Boolean).join(" ")}
  {...rest}
  {...expressionFrame()}
>
  {#if status === "live" || status === "photo"}
    <div class="bless-camera__frame">
      <!-- the front camera shows as a mirror, as people expect; the photo itself is not mirrored -->
      <video
        bind:this={video}
        class={["bless-camera__video", activeFacing === "user" ? "bless-camera__video--mirror" : ""]
          .filter(Boolean)
          .join(" ")}
        style:display={status === "live" ? undefined : "none"}
        aria-label={text.preview}
        autoplay
        muted
        playsinline
      ></video>
      {#if status === "photo"}
        <img class="bless-camera__photo" src={url} alt={text.photo} />
      {/if}
    </div>
  {/if}
  <div class="bless-camera__controls">
    {#if status === "idle" || status === "unavailable"}
      <BlessButton onclick={start}>{text.start}</BlessButton>
    {:else if status === "live"}
      <BlessButton onclick={capture}>{text.capture}</BlessButton>
      {#if cameras > 1}
        <BlessButton variant="outline" onclick={flip}>{text.switch}</BlessButton>
      {/if}
    {:else}
      <BlessButton variant="outline" onclick={retake}>{text.retake}</BlessButton>
    {/if}
  </div>
  <p class="bless-camera__status" role="status">
    {status === "unavailable" ? text.unavailable : ""}
  </p>
</div>
