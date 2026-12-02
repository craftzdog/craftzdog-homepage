import type { GLTF } from "three/addons/loaders/GLTFLoader.js";
import { Box3, Quaternion, Vector3, type Material, type Mesh, type Object3D } from "three/webgpu";
import { DIORAMA_LINKS, findLinkForNodeName, type DioramaLink } from "./diorama-links";
import { createDriftingParticle, type DriftingParticle } from "./drifting-particles";
import { VOXEL_SIZE_METERS } from "./voxel";
import {
  groundGridPlacement,
  wallPlacements,
  type GroundGridPlacement,
  type WallPlacements,
} from "./walls/wall-geometry";
import {
  createBakedVoxelMaterial,
  createEmberMaterial,
  createHighlightUniform,
  createLanternGlassMaterial,
  createPaintingMaterial,
  createSmokeMaterial,
  createSparkMaterial,
  type FlickerUniforms,
  type HighlightUniform,
} from "./materials";

const FIRE_CENTER_NODE = "fire_center";
const LANTERN_GLASS_NODE = "lantern_glass";
const CAMERA_NODE = "diorama_camera";
const SMOKE_NODE_PREFIX = "smoke_";
const SPARK_NODE_PREFIX = "spark_";
const TERRAIN_NODE = "terrain";
const FLOOR_HEIGHT_VOXELS = 20;

/** A clickable object in the scene. */
export type CampfireTarget = {
  link: DioramaLink;
  highlight: HighlightUniform;
  /** The top centre of the object, where its label points, in world space */
  labelAnchor: Vector3;
};

/** The campfire model, ready to render, plus the points the effects attach to. */
export type CampfireScene = {
  root: Object3D;
  smoke: Array<DriftingParticle>;
  sparks: Array<DriftingParticle>;
  targets: Array<CampfireTarget>;
  walls: WallPlacements;
  groundGrid: GroundGridPlacement;
  /** Points that must stay on screen: the island's corners and the walls' tops */
  framingPoints: Array<Vector3>;
  fireCenter: Vector3;
  lanternGlowCenter: Vector3;
  cameraPosition: Vector3;
  cameraQuaternion: Quaternion;
};

const isMesh = (object: Object3D): object is Mesh => (object as Mesh).isMesh === true;

const ignoreRaycast = () => {};

const requireNode = (root: Object3D, name: string): Object3D => {
  const node = root.getObjectByName(name);
  if (!node) {
    throw new Error(`The diorama model is missing its "${name}" node.`);
  }
  return node;
};

const materialName = (mesh: Mesh): string =>
  Array.isArray(mesh.material) ? "" : (mesh.material as Material).name;

const createStaticMaterialSet = (flicker: FlickerUniforms, highlight: HighlightUniform) => {
  const bakedVoxel = createBakedVoxelMaterial(flicker, highlight);
  const byExportedName = new Map<string, Material>([
    ["ember_glow", createEmberMaterial(highlight)],
    ["lantern_glow", createLanternGlassMaterial(flicker, highlight)],
    ["painting", createPaintingMaterial(flicker, highlight)],
  ]);
  return (exportedName: string) => byExportedName.get(exportedName) ?? bakedVoxel;
};

const boxCorners = (box: Box3): Array<Vector3> =>
  [box.min.x, box.max.x].flatMap((x) =>
    [box.min.y, box.max.y].flatMap((y) => [box.min.z, box.max.z].map((z) => new Vector3(x, y, z))),
  );

const labelAnchorOf = (root: Object3D, link: DioramaLink): Vector3 => {
  const bounds = new Box3();
  for (const nodeName of link.nodeNames) {
    bounds.expandByObject(requireNode(root, nodeName));
  }
  const center = bounds.getCenter(new Vector3());
  return new Vector3(center.x, bounds.max.y, center.z);
};

/**
 * Turns the loaded glTF into the diorama: replaces every exported material with its
 * baked-light node material, drops the exported lights, collects the smoke and sparks,
 * and sets up the clickable objects. Only clickable meshes respond to the pointer.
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

  const targets = DIORAMA_LINKS.map((link) => ({
    link,
    highlight: createHighlightUniform(),
    labelAnchor: labelAnchorOf(root, link),
  }));
  const materialSetFor = new Map(
    targets.map((target) => [target.link.id, createStaticMaterialSet(flicker, target.highlight)]),
  );
  const unclickableMaterials = createStaticMaterialSet(flicker, createHighlightUniform());

  const exportedLights: Array<Object3D> = [];
  const smoke: Array<DriftingParticle> = [];
  const sparks: Array<DriftingParticle> = [];

  root.traverse((object) => {
    if ((object as { isLight?: boolean }).isLight) {
      exportedLights.push(object);
      return;
    }
    if (!isMesh(object)) {
      return;
    }
    object.frustumCulled = false;
    const link = findLinkForNodeName(object.name);
    if (!link) {
      object.raycast = ignoreRaycast;
    }
    if (object.name.startsWith(SMOKE_NODE_PREFIX)) {
      const material = createSmokeMaterial();
      object.material = material;
      smoke.push(createDriftingParticle(object, material, gltf.animations));
    } else if (object.name.startsWith(SPARK_NODE_PREFIX)) {
      const material = createSparkMaterial();
      object.material = material;
      sparks.push(createDriftingParticle(object, material, gltf.animations));
    } else {
      const materialFor = (link && materialSetFor.get(link.id)) ?? unclickableMaterials;
      object.material = materialFor(materialName(object));
    }
  });

  for (const light of exportedLights) {
    light.removeFromParent();
  }

  const island = new Box3().setFromObject(requireNode(root, TERRAIN_NODE));
  const floorY = island.min.y + FLOOR_HEIGHT_VOXELS * VOXEL_SIZE_METERS;
  const walls = wallPlacements(island, floorY);
  const framingPoints = [
    ...boxCorners(island),
    ...walls.topCorners.map((corner) => new Vector3(corner.x, corner.y, corner.z)),
  ];

  const cameraNode = requireNode(root, CAMERA_NODE);
  const lanternGlowCenter = new Box3()
    .setFromObject(requireNode(root, LANTERN_GLASS_NODE))
    .getCenter(new Vector3());

  return {
    root,
    smoke,
    sparks,
    targets,
    walls,
    groundGrid: groundGridPlacement(island),
    framingPoints,
    fireCenter: requireNode(root, FIRE_CENTER_NODE).getWorldPosition(new Vector3()),
    lanternGlowCenter,
    cameraPosition: cameraNode.getWorldPosition(new Vector3()),
    cameraQuaternion: cameraNode.getWorldQuaternion(new Quaternion()),
  };
}
