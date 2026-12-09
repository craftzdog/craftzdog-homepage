/** When typing starts, and how fast it goes. */
export type TypingTiming = {
  delayMs: number;
  msPerCharacter: number;
};

/** How many characters of a text of `length` are typed `elapsedMs` after typing was asked for. */
export function typedLength(length: number, elapsedMs: number, timing: TypingTiming): number {
  const typingMs = elapsedMs - timing.delayMs;
  if (typingMs < 0) {
    return 0;
  }
  return Math.min(Math.floor(typingMs / timing.msPerCharacter) + 1, length);
}
