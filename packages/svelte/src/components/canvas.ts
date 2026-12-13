import type { CanvasView } from "@blessing-ui/core/utils/canvasView";

export interface BlessCanvasContext {
  get view(): CanvasView;
  toWorld: (clientX: number, clientY: number) => { x: number; y: number };
}

export const blessCanvasKey = Symbol("blessCanvas");
