import { useEffect, useState } from "react";
import { REDUCED_MOTION_QUERY } from "../diorama/use-ambient-motion";
import { useMediaQuery } from "../diorama/use-media-query";
import { typedLength, type TypingTiming } from "./typed-text";

const TITLE_TYPING: TypingTiming = { delayMs: 200, msPerCharacter: 45 };

const useTypedLength = (text: string, isInstant: boolean) => {
  const [length, setLength] = useState(0);

  useEffect(() => {
    if (isInstant) {
      return;
    }
    const startTime = performance.now();
    let frame = 0;
    const typeNextFrame = (now: number) => {
      const nextLength = typedLength(text.length, now - startTime, TITLE_TYPING);
      setLength(nextLength);
      if (nextLength < text.length) {
        frame = requestAnimationFrame(typeNextFrame);
      }
    };
    frame = requestAnimationFrame(typeNextFrame);
    return () => cancelAnimationFrame(frame);
  }, [text, isInstant]);

  return isInstant ? text.length : length;
};

type TypedTitleProps = {
  id: string;
  text: string;
};

/**
 * A title that types itself out with a blinking block cursor, like a terminal prompt.
 * Screen readers get the whole text at once; with reduced motion it appears at once.
 */
export function TypedTitle({ id, text }: TypedTitleProps) {
  const reducedMotion = useMediaQuery(REDUCED_MOTION_QUERY);
  const length = useTypedLength(text, reducedMotion);

  return (
    <span id={id} className="min-w-0 flex-1 truncate">
      <span className="sr-only">{text}</span>
      <span aria-hidden>
        {text.slice(0, length)}
        <span className="pixel-blink ml-0.5 inline-block h-[1em] w-[0.5em] translate-y-[0.15em] bg-campfire" />
      </span>
    </span>
  );
}
