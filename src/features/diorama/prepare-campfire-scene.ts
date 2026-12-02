import type { GLTF } from "three/addons/loaders/GLTFLoader.js";
import { Box3, Quaternion, Vector3, type Material, type Mesh, type Object3D } from "three/webgpu";
import { createDriftingParticle, type DriftingParticle } from "./drifting-particles";
import {
  createBakedVoxelMaterial,
  createEmberMaterial,
  createLanternGlassMaterial,
  createPaintingMaterial,
  createSmokeMaterial,
  createSparkMaterial,
  type FlickerUniforms,
} from "./materials";

const FIRE_CENTER_NODE = "fire_center";
const LANTERN_GLASS_NODE = "lantern_glass";
const CAMERA_NODE = "diorama_camera";
const SMOKE_NODE_PREFIX = "smoke_";
const SPARK_NODE_PREFIX = "spark_";

/** The campfire model, ready to render, plus the points the effects attach to. */
export type CampfireScene = {
  root: Object3D;
  smoke: Array<DriftingParticle>;
  sparks: Array<DriftingParticle>;
  fireCenter: Vector3;
  lanternGlowCenter: Vector3;
  cameraPosition: Vector3;
  cameraQuaternion: Quaternion;
};

const isMesh = (object: Object3D): object is Mesh => (object as Mesh).isMesh === true;

const requireNode = (root: Object3D, name: string): Object3D => {
  const node = root.getObjectByName(name);
  if (!node) {
    throw new Error(`The diorama model is missing its "${name}" node.`);
  }
  return node;
};

const materialName = (mesh: Mesh): string =>
  Array.isArray(mesh.material) ? "" : (mesh.material as Material).name;

const createStaticMaterials = (flicker: FlickerUniforms) => {
  const bakedVoxel = createBakedVoxelMaterial(flicker);
  const byExportedName = new Map<string, Material>([
    ["ember_glow", createEmberMaterial()],
    ["lantern_glow", createLanternGlassMaterial(flicker)],
    ["painting", createPaintingMaterial(flicker)],
  ]);
  return (exportedName: string) => byExportedName.get(exportedName) ?? bakedVoxel;
};

/**
 * Turns the loaded glTF into the diorama: replaces every exported material with its
 * baked-light node material, drops the exported lights, and collects the smoke and sparks.
 * It works on a copy, so the same loaded glTF can be prepared more than once.
 *
 * @param gltf - The loaded campfire model
 * @param flicker - The shared fire and lantern brightness uniforms
 * @throws If a node the diorama depends on is missing from the model
 */
export function prepareCampfireScene(
  gltf: Pick<GLTF, "scene" | "animations">,
  flicker: FlickerUniforms,
): CampfireScene {
  const root = gltf.scene.clone();
  root.updateMatrixWorld(true);

  const exportedLights: Array<Object3D> = [];
  const smoke: Array<DriftingParticle> = [];
  const sparks: Array<DriftingParticle> = [];
  const staticMaterialFor = createStaticMaterials(flicker);

  root.traverse((object) => {
    if ((object as { isLight?: boolean }).isLight) {
      exportedLights.push(object);
      return;
    }
    if (!isMesh(object)) {
      return;
    }
    object.frustumCulled = false;
    if (object.name.startsWith(SMOKE_NODE_PREFIX)) {
      const material = createSmokeMaterial();
      object.material = material;
      smoke.push(createDriftingParticle(object, material, gltf.animations));
    } else if (object.name.startsWith(SPARK_NODE_PREFIX)) {
      const material = createSparkMaterial();
      object.material = material;
      sparks.push(createDriftingParticle(object, material, gltf.animations));
    } else {
      object.material = staticMaterialFor(materialName(object));
    }
  });

  for (const light of exportedLights) {
    light.removeFromParent();
  }

  const cameraNode = requireNode(root, CAMERA_NODE);
  const lanternGlowCenter = new Box3()
    .setFromObject(requireNode(root, LANTERN_GLASS_NODE))
    .getCenter(new Vector3());

  return {
    root,
    smoke,
    sparks,
    fireCenter: requireNode(root, FIRE_CENTER_NODE).getWorldPosition(new Vector3()),
    lanternGlowCenter,
    cameraPosition: cameraNode.getWorldPosition(new Vector3()),
    cameraQuaternion: cameraNode.getWorldQuaternion(new Quaternion()),
  };
}
