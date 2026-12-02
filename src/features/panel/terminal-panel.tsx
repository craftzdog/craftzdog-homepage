"use client";

import "@fontsource/dotgothic16/latin-400.css";

import {
  useCallback,
  useEffect,
  useId,
  useRef,
  useState,
  type CSSProperties,
  type MouseEvent,
  type ReactNode,
  type SyntheticEvent,
} from "react";
import { forgetPanelOrigin, panelOriginFor, type ScreenPoint } from "./panel-origin";
import { playExitAnimation } from "./play-exit-animation";
import { TypedTitle } from "./typed-title";
import { useMoreBelow } from "./use-more-below";

const originStyle = (origin: ScreenPoint | null): CSSProperties | undefined =>
  origin
    ? ({
        "--panel-origin-x": `${origin.x}px`,
        "--panel-origin-y": `${origin.y}px`,
      } as CSSProperties)
    : undefined;

const scrollToTop = (scrollArea: HTMLElement | null) => {
  scrollArea?.scrollTo({ top: 0 });
};

const openAsModal = (dialog: HTMLDialogElement | null, content: HTMLElement | null) => {
  if (dialog && !dialog.open) {
    dialog.showModal();
    content?.focus();
  }
};

type TerminalPanelProps = {
  /** The title bar text, such as `~/works` */
  title: string;
  /** The route the panel opened on; it pops up from the object that opened it, if any */
  path: string;
  /** Called once the closing animation has finished */
  onClosed: () => void;
  children: ReactNode;
};

/**
 * A modal pixel-art text box over the diorama: a title bar that types out the page's path,
 * a close button, then the page's content in a scroll area with a blinking `▼` while there
 * is more below. It pops up from the object that opened it, or from the centre, in a few
 * hard steps; the close button, Escape and a click outside shrink it back before `onClosed`.
 */
export function TerminalPanel({ title, path, onClosed, children }: TerminalPanelProps) {
  const [origin] = useState(() => panelOriginFor(path));
  const dialogRef = useRef<HTMLDialogElement>(null);
  const contentRef = useRef<HTMLDivElement>(null);
  const [isClosing, setIsClosing] = useState(false);
  const titleId = useId();
  const isMoreBelow = useMoreBelow(contentRef);

  useEffect(() => {
    scrollToTop(contentRef.current);
  }, [title]);

  useEffect(() => {
    forgetPanelOrigin();
  }, []);

  const close = useCallback(async () => {
    const dialog = dialogRef.current;
    if (!dialog || isClosing) {
      return;
    }
    setIsClosing(true);
    await playExitAnimation(dialog);
    onClosed();
  }, [isClosing, onClosed]);

  const closeOnEscape = (event: SyntheticEvent<HTMLDialogElement>) => {
    event.preventDefault();
    void close();
  };

  const closeOnClickOutsideWindow = (event: MouseEvent<HTMLDialogElement>) => {
    if (event.target === event.currentTarget) {
      void close();
    }
  };

  return (
    <dialog
      ref={(dialog) => {
        dialogRef.current = dialog;
        openAsModal(dialog, contentRef.current);
      }}
      aria-labelledby={titleId}
      data-panel
      style={originStyle(origin)}
      className="terminal-panel fixed inset-0 m-0 h-dvh max-h-none w-full max-w-none bg-transparent p-0 text-stone-100 open:flex open:items-center open:justify-center sm:p-8"
      onCancel={closeOnEscape}
      onClick={closeOnClickOutsideWindow}
    >
      <div className="pixel-box relative flex h-full w-full flex-col sm:h-[min(100%,48rem)] sm:max-w-3xl lg:h-[min(100%,60rem)] lg:max-w-5xl">
        <div className="flex shrink-0 items-center gap-3 border-b-4 border-night-sky px-5 py-3 font-pixel text-campfire">
          <TypedTitle key={title} id={titleId} text={title} />
          <button
            type="button"
            aria-label="Close"
            className="-mr-1 grid size-8 shrink-0 place-items-center font-pixel text-xl leading-none outline-none hover:bg-campfire hover:text-night-sky focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-campfire"
            onClick={() => void close()}
          >
            ×
          </button>
        </div>
        <div
          ref={contentRef}
          tabIndex={-1}
          className="min-h-0 flex-1 overflow-y-auto overscroll-contain px-6 pt-6 pb-12 text-lg outline-none sm:px-10"
        >
          <div>{children}</div>
        </div>
        {isMoreBelow && (
          <span
            aria-hidden
            className="more-below-marker pixel-blink pointer-events-none absolute right-4 bottom-2 font-pixel leading-none text-campfire"
          >
            ▼
          </span>
        )}
      </div>
    </dialog>
  );
}
