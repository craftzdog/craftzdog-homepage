import type { DioramaLink } from "./diorama-links";

/** What the bar at the bottom of a phone's screen shows for a highlighted object. */
export type ActionBarContent = {
  name: string;
  /** The first line of the object's preview */
  line: string;
  buttonLabel: string;
};

/** The bar's text for a link: its name, a preview line, and where the button goes. */
export function actionBarContentFor(link: DioramaLink): ActionBarContent {
  return {
    name: link.label,
    line: link.preview.lines[0] ?? "",
    buttonLabel: link.opensInNewTab ? `Open ${new URL(link.href).host} ↗` : "Open →",
  };
}
