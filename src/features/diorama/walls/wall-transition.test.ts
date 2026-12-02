import { describe, expect, it } from "vite-plus/test";
import {
  INITIAL_WALL_TRANSITION,
  stepWallTransition,
  wallOpacity,
  type WallTransition,
} from "./wall-transition";

const FRAME = 1 / 60;

const runFrames = (start: WallTransition, frames: number, input: { targetKey: string }) => {
  let state = start;
  const redraws: Array<{ key: string; frame: number }> = [];
  for (let frame = 0; frame < frames; frame += 1) {
    const step = stepWallTransition(state, {
      ...input,
      deltaSeconds: FRAME,
    });
    state = step.state;
    if (step.redrawKey) {
      redraws.push({ key: step.redrawKey, frame });
    }
  }
  return { state, redraws };
};

const shownWelcome: WallTransition = { shownKey: "welcome", level: 1 };

describe("stepWallTransition", () => {
  it("starts with nothing drawn and fully faded", () => {
    expect(INITIAL_WALL_TRANSITION).toEqual({ shownKey: null, level: 0 });
  });

  it("draws the first content at once, since nothing is shown yet", () => {
    const step = stepWallTransition(INITIAL_WALL_TRANSITION, {
      targetKey: "welcome",
      deltaSeconds: FRAME,
    });
    expect(step.redrawKey).toBe("welcome");
    expect(step.state.shownKey).toBe("welcome");
  });

  it("fades in fully within 0.3 seconds", () => {
    const { state, redraws } = runFrames(INITIAL_WALL_TRANSITION, 18, {
      targetKey: "welcome",
    });
    expect(redraws.map((redraw) => redraw.key)).toEqual(["welcome"]);
    expect(wallOpacity(state)).toBe(1);
  });

  it("swaps to new content within 0.15 seconds of the change", () => {
    const { redraws } = runFrames(shownWelcome, 30, { targetKey: "works" });
    expect(redraws).toHaveLength(1);
    expect(redraws[0]?.key).toBe("works");
    expect(redraws[0]?.frame).toBeLessThanOrEqual(9);
  });

  it("fades out before swapping, then fades back in fully", () => {
    const firstFrame = stepWallTransition(shownWelcome, {
      targetKey: "works",
      deltaSeconds: FRAME,
    });
    expect(firstFrame.redrawKey).toBeNull();
    expect(wallOpacity(firstFrame.state)).toBeLessThan(1);

    const { state } = runFrames(shownWelcome, 30, { targetKey: "works" });
    expect(state.shownKey).toBe("works");
    expect(wallOpacity(state)).toBe(1);
  });
});

describe("wallOpacity", () => {
  it("eases out: most of the fade happens early", () => {
    expect(wallOpacity({ shownKey: "a", level: 0.5 })).toBeCloseTo(0.875);
  });
});
