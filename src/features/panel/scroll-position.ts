const SUB_PIXEL_TOLERANCE = 1;

type ScrollMetrics = Pick<HTMLElement, "scrollTop" | "clientHeight" | "scrollHeight">;

/** Whether a scroll area has content hidden below what it shows. */
export function hasMoreBelow({ scrollTop, clientHeight, scrollHeight }: ScrollMetrics): boolean {
  return scrollTop + clientHeight < scrollHeight - SUB_PIXEL_TOLERANCE;
}
