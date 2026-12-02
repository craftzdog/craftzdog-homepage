import { DIORAMA_LINKS } from "./diorama-links";
import { useDioramaUiState } from "./diorama-ui-store";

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
 * One label per clickable object, shown while its object is highlighted.
 */
export function ObjectLabels({ labels }: ObjectLabelsProps) {
  const { highlightedId } = useDioramaUiState();

  return DIORAMA_LINKS.map((link) => (
    <div
      key={link.id}
      ref={registerLabel(labels, link.id)}
      className="pointer-events-none absolute top-0 left-0"
    >
      <span
        data-object-label={link.id}
        className={`block -translate-x-1/2 -translate-y-[calc(100%+0.5rem)] rounded-full bg-stone-950/80 px-4 py-1.5 text-lg font-bold whitespace-nowrap text-stone-50 shadow-lg transition-opacity duration-150 ${link.id === highlightedId ? "opacity-100" : "opacity-0"}`}
      >
        {link.label}
      </span>
    </div>
  ));
}
