import { hashToUnit } from "./noise";

/** Number of glowing cubes that make up the campfire flame. */
export const FLAME_PARTICLE_COUNT = 120;

const SPAWN_RADIUS_VOXELS = 7;
const SPAWN_HEIGHT_VOXELS = 5;
const MAX_RISE_VOXELS = 20;
const MIN_RISE_VOXELS = 9;
const SHORTEST_LIFE_SECONDS = 0.5;
const LIFE_SPREAD_SECONDS = 0.6;
const PULL_TO_CENTRE = 0.65;
const WOBBLE_VOXELS = 1.5;
const WOBBLES_PER_LIFE = 1.5;
const GLOW_STRENGTH = 3.5;
const GLOW_FADE = 0.6;

const COOLING_STOPS = ["#fff6cf", "#ffd65a", "#ffa63a", "#f2632a", "#5a1a0c"] as const;

type LinearColor = { r: number; g: number; b: number };

/** A flame cube at one moment, in voxels relative to the fire's centre (Y up). */
export type FlameParticle = {
  x: number;
  y: number;
  z: number;
  sizeVoxels: number;
  age: number;
  color: LinearColor;
};

const srgbChannelToLinear = (channel: number) =>
  channel <= 0.04045 ? channel / 12.92 : ((channel + 0.055) / 1.055) ** 2.4;

const hexToLinear = (hex: string): LinearColor => {
  const packed = Number.parseInt(hex.slice(1), 16);
  return {
    r: srgbChannelToLinear(((packed >> 16) & 0xff) / 255),
    g: srgbChannelToLinear(((packed >> 8) & 0xff) / 255),
    b: srgbChannelToLinear((packed & 0xff) / 255),
  };
};

const COOLING_COLORS = COOLING_STOPS.map(hexToLinear);

/** Cubes shrink from 3 to 2 to 1 voxels over their life. */
export function flameSizeInVoxels(age: number): number {
  return 3 - Math.min(Math.floor(age * 3), 2);
}

/**
 * Lines a cube up with the voxel grid of the rest of the scene.
 * Odd-sized cubes sit on a voxel centre, even-sized ones on a grid corner.
 *
 * @param valueVoxels - The unsnapped coordinate, in voxels
 * @param sizeVoxels - The cube's edge length, in voxels
 */
export function snapToVoxelGrid(valueVoxels: number, sizeVoxels: number): number {
  return sizeVoxels % 2 === 1 ? Math.floor(valueVoxels) + 0.5 : Math.round(valueVoxels);
}

/**
 * The colour of a flame cube as it cools, already multiplied by its glow.
 * Values above 1 are intended: bloom picks them up.
 *
 * @param age - 0 when the cube is born, 1 when it dies
 */
export function flameColorAt(age: number): LinearColor {
  const position = Math.min(Math.max(age, 0), 1) * (COOLING_COLORS.length - 1);
  const lowerIndex = Math.min(Math.floor(position), COOLING_COLORS.length - 2);
  const blend = position - lowerIndex;
  const lower = COOLING_COLORS[lowerIndex] ?? COOLING_COLORS[0];
  const upper = COOLING_COLORS[lowerIndex + 1] ?? lower;
  if (!lower || !upper) {
    throw new Error("The flame needs at least two cooling colours.");
  }
  const glow = GLOW_STRENGTH * (1 - GLOW_FADE * age);
  return {
    r: (lower.r + (upper.r - lower.r) * blend) * glow,
    g: (lower.g + (upper.g - lower.g) * blend) * glow,
    b: (lower.b + (upper.b - lower.b) * blend) * glow,
  };
}

/**
 * Where one flame cube is at a given time. Each cube lives for 0.5–1.1 s, then is
 * reborn at a new random spot, so the flame never repeats a fixed shape.
 *
 * @param particleIndex - Which of the {@link FLAME_PARTICLE_COUNT} cubes
 * @param timeSeconds - Seconds since the scene started
 */
export function flameParticleAt(particleIndex: number, timeSeconds: number): FlameParticle {
  const lifeSeconds = SHORTEST_LIFE_SECONDS + LIFE_SPREAD_SECONDS * hashToUnit(particleIndex, 1);
  const livesSoFar = timeSeconds / lifeSeconds + hashToUnit(particleIndex, 2);
  const lifeIndex = Math.floor(livesSoFar);
  const age = livesSoFar - lifeIndex;
  const lifeSeed = particleIndex * 7919 + lifeIndex;

  const distanceFromCentre = hashToUnit(lifeSeed, 3) ** 2;
  const spawnAngle = 2 * Math.PI * hashToUnit(lifeSeed, 4);
  const pulledRadius = SPAWN_RADIUS_VOXELS * distanceFromCentre * (1 - PULL_TO_CENTRE * age);
  const wobbleAngle = 2 * Math.PI * (age * WOBBLES_PER_LIFE + hashToUnit(lifeSeed, 5));
  const rise = MAX_RISE_VOXELS - (MAX_RISE_VOXELS - MIN_RISE_VOXELS) * distanceFromCentre;

  const sizeVoxels = flameSizeInVoxels(age);
  const x = Math.cos(spawnAngle) * pulledRadius + WOBBLE_VOXELS * Math.sin(wobbleAngle);
  const z = Math.sin(spawnAngle) * pulledRadius + WOBBLE_VOXELS * Math.cos(wobbleAngle);
  const y = SPAWN_HEIGHT_VOXELS + rise * age;

  return {
    x: snapToVoxelGrid(x, sizeVoxels),
    y: snapToVoxelGrid(y, sizeVoxels),
    z: snapToVoxelGrid(z, sizeVoxels),
    sizeVoxels,
    age,
    color: flameColorAt(age),
  };
}
