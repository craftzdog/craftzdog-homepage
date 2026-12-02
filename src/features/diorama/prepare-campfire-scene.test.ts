import type { GLTF } from "three/addons/loaders/GLTFLoader.js";
import {
  BoxGeometry,
  Group,
  Mesh,
  MeshStandardMaterial,
  Object3D,
  PerspectiveCamera,
  PointLight,
  type Material,
} from "three/webgpu";
import { describe, expect, it } from "vite-plus/test";
import { DIORAMA_LINKS } from "./diorama-links";
import { createFlickerUniforms } from "./materials";
import { prepareCampfireScene } from "./prepare-campfire-scene";

const namedMesh = (name: string, materialName: string) => {
  const material = new MeshStandardMaterial();
  material.name = materialName;
  const mesh = new Mesh(new BoxGeometry(), material);
  mesh.name = name;
  return mesh;
};

const named = <T extends Object3D>(object: T, name: string): T => {
  object.name = name;
  return object;
};

const MATERIAL_NAME_BY_NODE = new Map([
  ["lantern_glass", "lantern_glow"],
  ["fire_embers", "ember_glow"],
  ["painting", "painting"],
]);

const createModel = (): Pick<GLTF, "scene" | "animations"> => {
  const scene = new Group();
  scene.add(
    namedMesh("terrain", "voxel"),
    ...DIORAMA_LINKS.flatMap((link) => link.nodeNames).map((nodeName) =>
      namedMesh(nodeName, MATERIAL_NAME_BY_NODE.get(nodeName) ?? "voxel"),
    ),
    named(new Object3D(), "fire_center"),
    named(new PerspectiveCamera(), "diorama_camera"),
    named(new PointLight(), "fire_light"),
  );
  return { scene, animations: [] };
};

const materialOf = (root: Object3D, name: string) =>
  (root.getObjectByName(name) as Mesh).material as Material;

describe("prepareCampfireScene", () => {
  it("gives each clickable object its own meshes, for its edge shine", () => {
    const campfire = prepareCampfireScene(createModel(), createFlickerUniforms());
    for (const target of campfire.targets) {
      expect(target.meshes.map((mesh) => mesh.name).toSorted()).toEqual(
        [...target.link.nodeNames].toSorted(),
      );
    }
  });

  it("gives glowing meshes their glow material, not the baked one", () => {
    const campfire = prepareCampfireScene(createModel(), createFlickerUniforms());
    expect(materialOf(campfire.root, "lantern_glass")).not.toBe(materialOf(campfire.root, "dog"));
  });

  it("keeps the glow material when the same model is prepared twice", () => {
    const model = createModel();
    prepareCampfireScene(model, createFlickerUniforms());
    const second = prepareCampfireScene(model, createFlickerUniforms());
    expect(materialOf(second.root, "lantern_glass")).not.toBe(materialOf(second.root, "dog"));
  });

  it("removes the exported lights", () => {
    const campfire = prepareCampfireScene(createModel(), createFlickerUniforms());
    expect(campfire.root.getObjectByName("fire_light")).toBeUndefined();
  });

  it("shares one baked material across clickable and other voxel meshes", () => {
    const campfire = prepareCampfireScene(createModel(), createFlickerUniforms());
    expect(materialOf(campfire.root, "dog")).toBe(materialOf(campfire.root, "terrain"));
    expect(materialOf(campfire.root, "kettle")).toBe(materialOf(campfire.root, "fire_logs"));
  });

  it("creates a resting highlight and a label anchor for every link", () => {
    const campfire = prepareCampfireScene(createModel(), createFlickerUniforms());
    expect(campfire.targets.map((target) => target.link.id)).toEqual(
      DIORAMA_LINKS.map((link) => link.id),
    );
    for (const target of campfire.targets) {
      expect(target.highlight.value).toBe(0);
      expect(target.labelAnchor.y).toBeCloseTo(0.5);
    }
  });

  it("only lets clickable meshes respond to the pointer", () => {
    const campfire = prepareCampfireScene(createModel(), createFlickerUniforms());
    const clickable = campfire.root.getObjectByName("dog") as Mesh;
    const unclickable = campfire.root.getObjectByName("terrain") as Mesh;
    expect(clickable.raycast).toBe(Mesh.prototype.raycast);
    expect(unclickable.raycast).not.toBe(Mesh.prototype.raycast);
  });

  it("names the missing node when the model is incomplete", () => {
    const model = createModel();
    model.scene.getObjectByName("fire_center")?.removeFromParent();
    expect(() => prepareCampfireScene(model, createFlickerUniforms())).toThrow(/fire_center/);
  });

  it("stands the walls on the island and frames the walls' tops", () => {
    const campfire = prepareCampfireScene(createModel(), createFlickerUniforms());
    expect(campfire.walls.left.center.x).toBeCloseTo(-0.5);
    expect(campfire.walls.right.center.z).toBeCloseTo(-0.5);
    const highest = Math.max(...campfire.framingPoints.map((point) => point.y));
    expect(highest).toBeCloseTo(-0.5 + 20 * 0.05 + campfire.walls.left.height);
    expect(campfire.groundGrid.center.y).toBeCloseTo(-0.5);
  });
});
