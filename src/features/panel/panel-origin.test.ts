import { beforeEach, describe, expect, it } from "vite-plus/test";
import { forgetPanelOrigin, panelOriginFor, rememberPanelOrigin } from "./panel-origin";

describe("panel origin", () => {
  beforeEach(() => {
    forgetPanelOrigin();
  });

  it("has no origin until an object opens a page", () => {
    expect(panelOriginFor("/works")).toBeNull();
  });

  it("returns where the object was for the page it opened", () => {
    rememberPanelOrigin("/works", { x: 120, y: 340 });
    expect(panelOriginFor("/works")).toEqual({ x: 120, y: 340 });
  });

  it("does not use an origin for another page", () => {
    rememberPanelOrigin("/works", { x: 120, y: 340 });
    expect(panelOriginFor("/about")).toBeNull();
  });

  it("forgets the origin once the panel has used it", () => {
    rememberPanelOrigin("/works", { x: 120, y: 340 });
    forgetPanelOrigin();
    expect(panelOriginFor("/works")).toBeNull();
  });
});
