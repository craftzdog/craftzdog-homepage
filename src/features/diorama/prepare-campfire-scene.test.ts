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

const createModel = (): Pick<GLTF, "scene" | "animations"> => {
  const scene = new Group();
  scene.add(
    namedMesh("dog", "voxel"),
    namedMesh("lantern_glass", "lantern_glow"),
    named(new Object3D(), "fire_center"),
    named(new PerspectiveCamera(), "diorama_camera"),
    named(new PointLight(), "fire_light"),
  );
  return { scene, animations: [] };
};

const materialOf = (root: Object3D, name: string) =>
  (root.getObjectByName(name) as Mesh).material as Material;

describe("prepareCampfireScene", () => {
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

  it("names the missing node when the model is incomplete", () => {
    const model = createModel();
    model.scene.getObjectByName("fire_center")?.removeFromParent();
    expect(() => prepareCampfireScene(model, createFlickerUniforms())).toThrow(/fire_center/);
  });
});
