import { beforeEach, describe, expect, it } from "vite-plus/test";
import { dioramaUiStore, isLinkLit } from "./diorama-ui-store";

describe("dioramaUiStore", () => {
  beforeEach(() => {
    dioramaUiStore.reset();
  });

  it("starts loading, with nothing highlighted or shown", () => {
    expect(dioramaUiStore.getSnapshot()).toEqual({
      sceneStatus: "loading",
      highlightedId: null,
      isShowingAll: false,
    });
  });

  it("highlights a link and clears it again", () => {
    dioramaUiStore.highlight("works");
    expect(dioramaUiStore.getSnapshot().highlightedId).toBe("works");
    dioramaUiStore.clearHighlight("works");
    expect(dioramaUiStore.getSnapshot().highlightedId).toBeNull();
  });

  it("keeps a newer highlight when an older one is cleared", () => {
    dioramaUiStore.highlight("works");
    dioramaUiStore.highlight("blogs");
    dioramaUiStore.clearHighlight("works");
    expect(dioramaUiStore.getSnapshot().highlightedId).toBe("blogs");
  });

  it("clears any highlight when asked without an id", () => {
    dioramaUiStore.highlight("works");
    dioramaUiStore.clearHighlight();
    expect(dioramaUiStore.getSnapshot().highlightedId).toBeNull();
  });

  it("toggles showing every clickable object", () => {
    dioramaUiStore.toggleShowAll();
    expect(dioramaUiStore.getSnapshot().isShowingAll).toBe(true);
    dioramaUiStore.toggleShowAll();
    expect(dioramaUiStore.getSnapshot().isShowingAll).toBe(false);
  });

  it("hides every object again", () => {
    dioramaUiStore.toggleShowAll();
    dioramaUiStore.hideAll();
    expect(dioramaUiStore.getSnapshot().isShowingAll).toBe(false);
  });

  it("records whether the scene rendered", () => {
    dioramaUiStore.setSceneStatus("failed");
    expect(dioramaUiStore.getSnapshot().sceneStatus).toBe("failed");
  });

  it("notifies subscribers only when the state changes", () => {
    let notifications = 0;
    const unsubscribe = dioramaUiStore.subscribe(() => {
      notifications += 1;
    });
    dioramaUiStore.highlight("works");
    dioramaUiStore.highlight("works");
    dioramaUiStore.clearHighlight("blogs");
    unsubscribe();
    dioramaUiStore.clearHighlight();
    expect(notifications).toBe(1);
  });

  it("returns the same snapshot until something changes", () => {
    const before = dioramaUiStore.getSnapshot();
    dioramaUiStore.clearHighlight();
    expect(dioramaUiStore.getSnapshot()).toBe(before);
  });
});

describe("isLinkLit", () => {
  it("lights the highlighted link only", () => {
    const state = { sceneStatus: "ready", highlightedId: "works", isShowingAll: false } as const;
    expect(isLinkLit("works", state)).toBe(true);
    expect(isLinkLit("blogs", state)).toBe(false);
  });

  it("lights every link while all are shown", () => {
    const state = { sceneStatus: "ready", highlightedId: null, isShowingAll: true } as const;
    expect(isLinkLit("blogs", state)).toBe(true);
  });
});
