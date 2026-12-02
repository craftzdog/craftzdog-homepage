import { describe, expect, it } from "vite-plus/test";
import { edgeGlowFor } from "./edge-glow";

const resting = [0, 0, 0];
const noShine = { objectIndex: null, intensity: 0 };

describe("edgeGlowFor", () => {
  it("glows around the highlighted object, as bright as its eased highlight", () => {
    expect(edgeGlowFor({ highlights: [0, 0.7, 0], shine: noShine, isPanelOpen: false })).toEqual({
      objectIndex: 1,
      intensity: 0.7,
    });
  });

  it("follows the most highlighted object while one fades out and another fades in", () => {
    expect(
      edgeGlowFor({ highlights: [0.3, 0.6, 0], shine: noShine, isPanelOpen: false }).objectIndex,
    ).toBe(1);
  });

  it("lets a highlight win over a scheduled shine", () => {
    expect(
      edgeGlowFor({
        highlights: [0, 0, 1],
        shine: { objectIndex: 0, intensity: 1 },
        isPanelOpen: false,
      }),
    ).toEqual({ objectIndex: 2, intensity: 1 });
  });

  it("shows the scheduled shine when nothing is highlighted", () => {
    expect(
      edgeGlowFor({
        highlights: resting,
        shine: { objectIndex: 0, intensity: 0.5 },
        isPanelOpen: false,
      }),
    ).toEqual({ objectIndex: 0, intensity: 0.5 });
  });

  it("shows nothing while a page is open", () => {
    expect(
      edgeGlowFor({
        highlights: resting,
        shine: { objectIndex: 0, intensity: 0.5 },
        isPanelOpen: true,
      }),
    ).toEqual(noShine);
  });
});
