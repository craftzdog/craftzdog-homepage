import { describe, expect, it } from "vite-plus/test";
import { panelRouteFor } from "./panel-route";

describe("panelRouteFor", () => {
  it("keeps the panel closed on the home page", () => {
    expect(panelRouteFor("/")).toBeNull();
  });

  it("titles the panel with the page's path, like a terminal's working directory", () => {
    expect(panelRouteFor("/works")).toEqual({ title: "~/works", pageId: "works" });
  });

  it("belongs a detail page to the object of its section", () => {
    expect(panelRouteFor("/works/inkdrop")).toEqual({
      title: "~/works/inkdrop",
      pageId: "works",
    });
  });

  it("ignores a trailing slash", () => {
    expect(panelRouteFor("/about/")).toEqual({ title: "~/about", pageId: "about" });
  });

  it("opens with no object for a page outside the diorama, such as not found", () => {
    expect(panelRouteFor("/nowhere")).toEqual({ title: "~/nowhere", pageId: null });
  });

  it("does not match a section by a shared prefix alone", () => {
    expect(panelRouteFor("/worksheet")?.pageId).toBeNull();
  });
});
