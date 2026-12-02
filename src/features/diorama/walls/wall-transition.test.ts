import { describe, expect, it } from "vite-plus/test";
import {
  INITIAL_WALL_TRANSITION,
  stepWallTransition,
  sweepProgress,
  wallOpacity,
  type WallTransition,
} from "./wall-transition";

const FRAME = 1 / 60;

const runFrames = (
  start: WallTransition,
  frames: number,
  input: { targetKey: string; reducedMotion: boolean },
) => {
  let state = start;
  const redraws: Array<{ key: string; frame: number }> = [];
  for (let frame = 0; frame < frames; frame += 1) {
    const step = stepWallTransition(state, {
      ...input,
      timeSeconds: frame * FRAME,
      deltaSeconds: FRAME,
    });
    state = step.state;
    if (step.redrawKey) {
      redraws.push({ key: step.redrawKey, frame });
    }
  }
  return { state, redraws };
};

const shownWelcome: WallTransition = { shownKey: "welcome", level: 1, sweepStartSeconds: null };

describe("stepWallTransition", () => {
  it("starts with nothing drawn and fully faded", () => {
    expect(INITIAL_WALL_TRANSITION).toEqual({ shownKey: null, level: 0, sweepStartSeconds: null });
  });

  it("draws the first content at once, since nothing is shown yet", () => {
    const step = stepWallTransition(INITIAL_WALL_TRANSITION, {
      targetKey: "welcome",
      timeSeconds: 0,
      deltaSeconds: FRAME,
      reducedMotion: false,
    });
    expect(step.redrawKey).toBe("welcome");
    expect(step.state.shownKey).toBe("welcome");
  });

  it("fades in fully within 0.3 seconds", () => {
    const { state, redraws } = runFrames(INITIAL_WALL_TRANSITION, 18, {
      targetKey: "welcome",
      reducedMotion: false,
    });
    expect(redraws.map((redraw) => redraw.key)).toEqual(["welcome"]);
    expect(wallOpacity(state)).toBe(1);
  });

  it("swaps to new content within 0.15 seconds of the change", () => {
    const { redraws } = runFrames(shownWelcome, 30, { targetKey: "works", reducedMotion: false });
    expect(redraws).toHaveLength(1);
    expect(redraws[0]?.key).toBe("works");
    expect(redraws[0]?.frame).toBeLessThanOrEqual(9);
  });

  it("fades out before swapping, then fades back in fully", () => {
    const firstFrame = stepWallTransition(shownWelcome, {
      targetKey: "works",
      timeSeconds: 0,
      deltaSeconds: FRAME,
      reducedMotion: false,
    });
    expect(firstFrame.redrawKey).toBeNull();
    expect(wallOpacity(firstFrame.state)).toBeLessThan(1);

    const { state } = runFrames(shownWelcome, 30, { targetKey: "works", reducedMotion: false });
    expect(state.shownKey).toBe("works");
    expect(wallOpacity(state)).toBe(1);
  });

  it("starts a sweep when new content is drawn", () => {
    const { state } = runFrames(INITIAL_WALL_TRANSITION, 2, {
      targetKey: "welcome",
      reducedMotion: false,
    });
    expect(state.sweepStartSeconds).toBe(0);
  });

  it("skips the sweep when reduced motion is requested", () => {
    const { state } = runFrames(INITIAL_WALL_TRANSITION, 2, {
      targetKey: "welcome",
      reducedMotion: true,
    });
    expect(state.sweepStartSeconds).toBeNull();
  });
});

describe("wallOpacity", () => {
  it("eases out: most of the fade happens early", () => {
    expect(wallOpacity({ shownKey: "a", level: 0.5, sweepStartSeconds: null })).toBeCloseTo(0.875);
  });
});

describe("sweepProgress", () => {
  it("is complete when there is no sweep", () => {
    expect(sweepProgress({ shownKey: "a", level: 1, sweepStartSeconds: null }, 5)).toBe(1);
  });

  it("eases from 0 to 1 within 0.4 seconds, then stays at 1", () => {
    const state: WallTransition = { shownKey: "a", level: 1, sweepStartSeconds: 2 };
    expect(sweepProgress(state, 2)).toBe(0);
    expect(sweepProgress(state, 2.2)).toBeCloseTo(0.875);
    expect(sweepProgress(state, 2.4)).toBe(1);
    expect(sweepProgress(state, 10)).toBe(1);
  });
});
