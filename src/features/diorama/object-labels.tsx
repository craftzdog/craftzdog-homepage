import { DIORAMA_LINKS } from "./diorama-links";
import { isLinkLit, useDioramaUiState } from "./diorama-ui-store";

const registerLabel = (labels: Map<string, HTMLElement>, linkId: string) => {
  return (element: HTMLElement | null) => {
    if (!element) {
      return;
    }
    labels.set(linkId, element);
    return () => {
      labels.delete(linkId);
    };
  };
};

type ObjectLabelsProps = {
  /** Filled with each label element, by link id, for the scene to position */
  labels: Map<string, HTMLElement>;
};

/**
 * One label per clickable object. A label shows while its object is highlighted,
 * or while the "?" button is showing every object.
 */
export function ObjectLabels({ labels }: ObjectLabelsProps) {
  const uiState = useDioramaUiState();

  return DIORAMA_LINKS.map((link) => (
    <div
      key={link.id}
      ref={registerLabel(labels, link.id)}
      className="pointer-events-none absolute top-0 left-0"
    >
      <span
        data-object-label={link.id}
        className={`block -translate-x-1/2 -translate-y-[calc(100%+0.5rem)] rounded-full bg-stone-950/80 px-3 py-1 text-sm font-bold whitespace-nowrap text-stone-50 shadow-lg transition-opacity duration-150 ${isLinkLit(link.id, uiState) ? "opacity-100" : "opacity-0"}`}
      >
        {link.label}
      </span>
    </div>
  ));
}
