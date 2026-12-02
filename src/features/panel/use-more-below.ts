import { useEffect, useState, type RefObject } from "react";
import { hasMoreBelow } from "./scroll-position";

/**
 * Whether the scroll area has content hidden below, updated as it scrolls and as it or its
 * content (the first child) changes size.
 */
export function useMoreBelow(scrollAreaRef: RefObject<HTMLElement | null>): boolean {
  const [isMoreBelow, setIsMoreBelow] = useState(false);

  useEffect(() => {
    const scrollArea = scrollAreaRef.current;
    if (!scrollArea) {
      return;
    }
    const update = () => setIsMoreBelow(hasMoreBelow(scrollArea));
    const resizeObserver = new ResizeObserver(update);
    resizeObserver.observe(scrollArea);
    if (scrollArea.firstElementChild) {
      resizeObserver.observe(scrollArea.firstElementChild);
    }
    scrollArea.addEventListener("scroll", update, { passive: true });
    return () => {
      resizeObserver.disconnect();
      scrollArea.removeEventListener("scroll", update);
    };
  }, [scrollAreaRef]);

  return isMoreBelow;
}
