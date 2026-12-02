import { useFrame } from "@react-three/fiber";
import { useMemo } from "react";
import { BoxGeometry, Color, InstancedMesh, Matrix4, type Vector3 } from "three/webgpu";
import { FLAME_PARTICLE_COUNT, flameParticleAt } from "./flame-particles";
import { createFlameMaterial } from "./materials";
import { VOXEL_SIZE_METERS } from "./voxel";

type CampfireFlameProps = {
  /** The base of the flame, in world space */
  center: Vector3;
};

const instanceMatrix = new Matrix4();
const instanceColor = new Color();

const createFlameMesh = () => {
  const mesh = new InstancedMesh(
    new BoxGeometry(1, 1, 1),
    createFlameMaterial(),
    FLAME_PARTICLE_COUNT,
  );
  mesh.frustumCulled = false;
  return mesh;
};

const writeFlameFrame = (flame: InstancedMesh, center: Vector3, timeSeconds: number) => {
  for (let index = 0; index < FLAME_PARTICLE_COUNT; index += 1) {
    const particle = flameParticleAt(index, timeSeconds);
    const size = particle.sizeVoxels * VOXEL_SIZE_METERS;
    instanceMatrix.makeScale(size, size, size);
    instanceMatrix.setPosition(
      center.x + particle.x * VOXEL_SIZE_METERS,
      center.y + particle.y * VOXEL_SIZE_METERS,
      center.z + particle.z * VOXEL_SIZE_METERS,
    );
    flame.setMatrixAt(index, instanceMatrix);
    flame.setColorAt(
      index,
      instanceColor.setRGB(particle.color.r, particle.color.g, particle.color.b),
    );
  }
  flame.instanceMatrix.needsUpdate = true;
  if (flame.instanceColor) {
    flame.instanceColor.needsUpdate = true;
  }
};

/** The campfire's flame: glowing cubes that are born at its base, rise, cool and shrink. */
export function CampfireFlame({ center }: CampfireFlameProps) {
  const flame = useMemo(() => createFlameMesh(), []);

  useFrame(({ clock }) => {
    writeFlameFrame(flame, center, clock.getElapsedTime());
  });

  return <primitive object={flame} />;
}
