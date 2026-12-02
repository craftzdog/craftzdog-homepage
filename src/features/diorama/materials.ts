import { attribute, color, float, materialOpacity, uniform, uv, vertexColor } from "three/tsl";
import {
  AdditiveBlending,
  DoubleSide,
  MeshBasicNodeMaterial,
  SpriteNodeMaterial,
  type Material,
  type UniformNode,
} from "three/webgpu";

const BAKED_LIGHT_SCALE = 4;
const BASE_LIGHT_GAIN = 0.7;
const FIRE_LIGHT_GAIN = 1.6;
const LANTERN_LIGHT_GAIN = 0.6;
const PAINTING_SELF_GLOW = 0.15;
const SMOKE_BRIGHTNESS = 0.35;
const EMBER_AND_LANTERN_GLOW = 4;
const SPARK_GLOW = 6;
const GLARE_COLOR = "#ffc670";
const GLARE_OPACITY = 0.28;
const HIGHLIGHT_GAIN = 0.6;

/** 0 at rest, 1 when the object is highlighted; eased in between. */
export type HighlightUniform = UniformNode<"float">;

/** Creates a highlight uniform for one clickable object, starting at rest. */
export function createHighlightUniform(): HighlightUniform {
  return uniform(0);
}

const brighten = (highlight: HighlightUniform) => float(1).add(highlight.mul(HIGHLIGHT_GAIN));

/** Brightness multipliers that animate every frame, shared by all diorama materials. */
export type FlickerUniforms = {
  fire: UniformNode<"float">;
  lantern: UniformNode<"float">;
};

/** Creates the shared fire and lantern brightness uniforms, both starting at 1. */
export function createFlickerUniforms(): FlickerUniforms {
  return { fire: uniform(1), lantern: uniform(1) };
}

const bakedLight = (flicker: FlickerUniforms) => {
  const baseLight = attribute("color_1", "vec4").rgb.mul(BAKED_LIGHT_SCALE * BASE_LIGHT_GAIN);
  const fireLight = attribute("color_2", "vec4").rgb.mul(FIRE_LIGHT_GAIN).mul(flicker.fire);
  const lanternLight = attribute("color_3", "vec4")
    .rgb.mul(BAKED_LIGHT_SCALE * LANTERN_LIGHT_GAIN)
    .mul(flicker.lantern);
  return baseLight.add(fireLight).add(lanternLight);
};

/**
 * Unlit material for voxel meshes whose lighting is baked into vertex colours:
 * `color` holds the albedo, `color_1`–`color_3` the base, fire and lantern light.
 */
export function createBakedVoxelMaterial(
  flicker: FlickerUniforms,
  highlight: HighlightUniform,
): Material {
  const material = new MeshBasicNodeMaterial({ side: DoubleSide });
  material.colorNode = vertexColor(0).rgb.mul(bakedLight(flicker)).mul(brighten(highlight));
  return material;
}

/** Like {@link createBakedVoxelMaterial}, but the painting faintly lights itself so it reads at night. */
export function createPaintingMaterial(
  flicker: FlickerUniforms,
  highlight: HighlightUniform,
): Material {
  const material = new MeshBasicNodeMaterial({ side: DoubleSide });
  const albedo = vertexColor(0).rgb;
  material.colorNode = albedo
    .mul(bakedLight(flicker))
    .add(albedo.mul(PAINTING_SELF_GLOW))
    .mul(brighten(highlight));
  return material;
}

/** Glowing embers in the fire pit. */
export function createEmberMaterial(highlight: HighlightUniform): Material {
  const material = new MeshBasicNodeMaterial({ side: DoubleSide });
  material.colorNode = vertexColor(0).rgb.mul(EMBER_AND_LANTERN_GLOW).mul(brighten(highlight));
  return material;
}

/** The lantern's glass, which brightens and dims with the lantern light. */
export function createLanternGlassMaterial(
  flicker: FlickerUniforms,
  highlight: HighlightUniform,
): Material {
  const material = new MeshBasicNodeMaterial({ side: DoubleSide });
  material.colorNode = vertexColor(0)
    .rgb.mul(EMBER_AND_LANTERN_GLOW)
    .mul(flicker.lantern)
    .mul(brighten(highlight));
  return material;
}

/** One smoke cube. Each cube needs its own material, because each fades on its own schedule. */
export function createSmokeMaterial(): MeshBasicNodeMaterial {
  const material = new MeshBasicNodeMaterial({
    side: DoubleSide,
    transparent: true,
    depthWrite: false,
  });
  material.colorNode = vertexColor(0).rgb.mul(SMOKE_BRIGHTNESS);
  return material;
}

/** One spark. Its glow dims together with its opacity. */
export function createSparkMaterial(): MeshBasicNodeMaterial {
  const material = new MeshBasicNodeMaterial({
    side: DoubleSide,
    transparent: true,
    depthWrite: false,
  });
  material.colorNode = vertexColor(0).rgb.mul(SPARK_GLOW).mul(materialOpacity);
  return material;
}

/** The flame cubes: white, tinted per instance by colours brighter than 1. */
export function createFlameMaterial(): Material {
  return new MeshBasicNodeMaterial({ side: DoubleSide });
}

/** A soft, round glow around the lantern, drawn over everything else. */
export function createLanternGlareMaterial(flicker: FlickerUniforms): SpriteNodeMaterial {
  const material = new SpriteNodeMaterial({
    transparent: true,
    depthTest: false,
    depthWrite: false,
    blending: AdditiveBlending,
  });
  const distanceFromCentre = uv().sub(0.5).length().mul(2);
  const falloff = float(1).sub(distanceFromCentre).clamp(0, 1).pow(2);
  material.colorNode = color(GLARE_COLOR);
  material.opacityNode = falloff.mul(GLARE_OPACITY).mul(flicker.lantern);
  return material;
}
