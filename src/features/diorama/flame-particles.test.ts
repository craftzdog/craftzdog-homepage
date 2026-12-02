import { describe, expect, it } from "vite-plus/test";
import {
  FLAME_PARTICLE_COUNT,
  flameColorAt,
  flameParticleAt,
  flameSizeInVoxels,
  snapToVoxelGrid,
} from "./flame-particles";

const brightness = (age: number) => {
  const color = flameColorAt(age);
  return color.r + color.g + color.b;
};

const sampleTimes = Array.from({ length: 200 }, (_, index) => index * 0.037);

describe("flameSizeInVoxels", () => {
  it("shrinks from 3 to 2 to 1 voxels as the particle ages", () => {
    expect(flameSizeInVoxels(0)).toBe(3);
    expect(flameSizeInVoxels(0.5)).toBe(2);
    expect(flameSizeInVoxels(0.9)).toBe(1);
  });
});

describe("snapToVoxelGrid", () => {
  it("centres odd-sized cubes on a voxel", () => {
    expect(snapToVoxelGrid(2.2, 3)).toBe(2.5);
    expect(snapToVoxelGrid(-0.2, 1)).toBe(-0.5);
  });

  it("puts even-sized cubes on a grid corner", () => {
    expect(snapToVoxelGrid(2.4, 2)).toBe(2);
    expect(snapToVoxelGrid(2.6, 2)).toBe(3);
  });
});

describe("flameColorAt", () => {
  it("starts pale yellow and ends dark red", () => {
    const newborn = flameColorAt(0);
    const dying = flameColorAt(1);
    expect(newborn.r).toBeGreaterThan(dying.r);
    expect(newborn.g).toBeGreaterThan(dying.g);
  });

  it("gets darker as it ages", () => {
    expect(brightness(0.2)).toBeGreaterThan(brightness(0.6));
    expect(brightness(0.6)).toBeGreaterThan(brightness(0.95));
  });

  it("glows above 1 when young, so bloom picks it up", () => {
    expect(flameColorAt(0).r).toBeGreaterThan(1);
  });
});

describe("flameParticleAt", () => {
  it("is deterministic for the same index and time", () => {
    expect(flameParticleAt(7, 1.25)).toEqual(flameParticleAt(7, 1.25));
  });

  it("keeps every particle near the fire and above its base", () => {
    for (let index = 0; index < FLAME_PARTICLE_COUNT; index += 1) {
      for (const time of sampleTimes) {
        const particle = flameParticleAt(index, time);
        expect(Math.hypot(particle.x, particle.z)).toBeLessThanOrEqual(9);
        expect(particle.y).toBeGreaterThanOrEqual(4);
        expect(particle.y).toBeLessThanOrEqual(27);
      }
    }
  });

  it("rises as it ages within one life", () => {
    const early = flameParticleAt(3, 0.01);
    const later = flameParticleAt(3, 0.2);
    if (later.age > early.age) {
      expect(later.y).toBeGreaterThanOrEqual(early.y);
    }
  });

  it("spreads the particles through different ages", () => {
    const ages = Array.from({ length: FLAME_PARTICLE_COUNT }, (_, index) =>
      Math.floor(flameParticleAt(index, 2).age * 4),
    );
    expect(new Set(ages).size).toBe(4);
  });
});
