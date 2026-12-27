/** Match the click to the availability of this control when the press began. */
export function createPressGuard() {
  // A fresh press supersedes a cancelled press from the same input device.
  let blocked: Map<string, number> | undefined;
  let lastPressInactive = false;
  return {
    begin(e: PointerEvent, inactive: boolean) {
      lastPressInactive = inactive;
      if (inactive) (blocked ??= new Map()).set(e.pointerType, e.pointerId);
      else blocked?.delete(e.pointerType);
    },
    blocked(e: MouseEvent) {
      // Keyboard clicks have zero detail. Some browsers still send MouseEvents.
      if (e.detail === 0) return false;
      return e instanceof PointerEvent && e.pointerType
        ? blocked?.get(e.pointerType) === e.pointerId
        : lastPressInactive;
    },
  };
}
