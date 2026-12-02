const EXIT_ANIMATION_TIMEOUT_MS = 600;

const ends = (animation: Animation) =>
  animation.effect?.getComputedTiming().iterations !== Number.POSITIVE_INFINITY;

/**
 * Marks the element `data-closing`, so its CSS animates to the closed look, and resolves
 * when those animations have finished. Endless animations inside it, such as a blinking
 * cursor, are not waited for.
 */
export async function playExitAnimation(element: HTMLElement): Promise<void> {
  element.dataset.closing = "";
  const animations = element.getAnimations({ subtree: true }).filter(ends);
  await Promise.race([
    Promise.allSettled(animations.map((animation) => animation.finished)),
    new Promise((resolve) => setTimeout(resolve, EXIT_ANIMATION_TIMEOUT_MS)),
  ]);
}
