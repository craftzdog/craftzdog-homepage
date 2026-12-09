/** A point on the screen, in CSS pixels from the viewport's top left. */
export type ScreenPoint = { x: number; y: number };

let rememberedOrigin: { path: string; point: ScreenPoint } | null = null;

/** Remembers where on screen the object that opens `path` is, for the panel to pop up from. */
export function rememberPanelOrigin(path: string, point: ScreenPoint): void {
  rememberedOrigin = { path, point };
}

/** Where the panel for `path` should pop up from, or `null` to pop up from the centre. */
export function panelOriginFor(path: string): ScreenPoint | null {
  return rememberedOrigin?.path === path ? rememberedOrigin.point : null;
}

/** Forgets the remembered origin, so a later visit by URL or text link pops up from the centre. */
export function forgetPanelOrigin(): void {
  rememberedOrigin = null;
}
