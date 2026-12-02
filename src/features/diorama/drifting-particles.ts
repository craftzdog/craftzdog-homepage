import type { AnimationClip, Interpolant, MeshBasicNodeMaterial, Object3D } from "three/webgpu";
import { cycleProgress, findBirthTime } from "./particle-cycle";

const POSITION_COMPONENTS = 3;
const HEIGHT_COMPONENT = 1;

/** A smoke cube or spark that loops along the path baked into its animation clip. */
export type DriftingParticle = {
  object: Object3D;
  material: MeshBasicNodeMaterial;
  path: Interpolant;
  clipStart: number;
  cycleDuration: number;
  birthTime: number;
};

/**
 * Pairs a smoke or spark node with its exported position track, which covers exactly one loop.
 *
 * @throws If the node has no position track, or the track has fewer than two keys
 */
export function createDriftingParticle(
  object: Object3D,
  material: MeshBasicNodeMaterial,
  clips: ReadonlyArray<AnimationClip>,
): DriftingParticle {
  const trackName = `${object.name}.position`;
  const track = clips
    .flatMap((clip) => clip.tracks)
    .find((candidate) => candidate.name === trackName);
  const keyTimes = track ? Array.from(track.times) : [];
  const firstKey = keyTimes[0];
  const lastKey = keyTimes.at(-1);
  if (!track || firstKey === undefined || lastKey === undefined || lastKey <= firstKey) {
    throw new Error(`The diorama model has no usable animation for "${object.name}".`);
  }
  const keyHeights = keyTimes.map(
    (_, keyIndex) => track.values[keyIndex * POSITION_COMPONENTS + HEIGHT_COMPONENT] ?? 0,
  );
  return {
    object,
    material,
    path: track.InterpolantFactoryMethodLinear(),
    clipStart: firstKey,
    cycleDuration: lastKey - firstKey,
    birthTime: findBirthTime(keyTimes, keyHeights),
  };
}

/**
 * Moves a particle along its path and fades it for the given time.
 *
 * @param particle - The particle to update
 * @param timeSeconds - Seconds since the scene started
 * @param opacityAt - The particle's opacity for a progress through its life in [0, 1)
 */
export function updateDriftingParticle(
  particle: DriftingParticle,
  timeSeconds: number,
  opacityAt: (progress: number) => number,
): void {
  const { cycleDuration, clipStart } = particle;
  const clipTime =
    clipStart +
    cycleProgress({ time: timeSeconds, birthTime: clipStart, cycleDuration }) * cycleDuration;
  const position = particle.path.evaluate(clipTime);
  particle.object.position.set(position[0] ?? 0, position[1] ?? 0, position[2] ?? 0);
  particle.material.opacity = opacityAt(
    cycleProgress({ time: timeSeconds, birthTime: particle.birthTime, cycleDuration }),
  );
}
