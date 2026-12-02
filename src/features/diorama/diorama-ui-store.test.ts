import { beforeEach, describe, expect, it } from "vite-plus/test";
import { dioramaUiStore } from "./diorama-ui-store";

describe("dioramaUiStore", () => {
  beforeEach(() => {
    dioramaUiStore.reset();
  });

  it("starts loading, with nothing highlighted", () => {
    expect(dioramaUiStore.getSnapshot()).toEqual({
      sceneStatus: "loading",
      highlightedId: null,
      isPanelOpen: false,
      panelPageId: null,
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

  it("records whether the scene rendered", () => {
    dioramaUiStore.setSceneStatus("failed");
    expect(dioramaUiStore.getSnapshot().sceneStatus).toBe("failed");
  });

  it("opens the panel on a page and closes it again", () => {
    dioramaUiStore.openPanel("works");
    expect(dioramaUiStore.getSnapshot()).toMatchObject({ isPanelOpen: true, panelPageId: "works" });
    dioramaUiStore.closePanel();
    expect(dioramaUiStore.getSnapshot()).toMatchObject({ isPanelOpen: false, panelPageId: null });
  });

  it("opens the panel on a page with no object, such as not found", () => {
    dioramaUiStore.openPanel(null);
    expect(dioramaUiStore.getSnapshot()).toMatchObject({ isPanelOpen: true, panelPageId: null });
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
