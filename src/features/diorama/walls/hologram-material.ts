import { texture, uniform, uv } from "three/tsl";
import {
  AdditiveBlending,
  DoubleSide,
  MeshBasicNodeMaterial,
  type Texture,
  type UniformNode,
} from "three/webgpu";

const TEXT_GLOW = 2.6;

/** Uniforms shared by both walls, updated every frame. */
export type HologramUniforms = {
  /** The content's visibility: 0 hidden, 1 fully shown */
  opacity: UniformNode<"float">;
  /** Dimmer for the welcome message, full for a preview */
  brightness: UniformNode<"float">;
};

/** Creates the walls' uniforms, starting hidden. */
export function createHologramUniforms(): HologramUniforms {
  return { opacity: uniform(0), brightness: uniform(1) };
}

/**
 * Light drawn onto the scene rather than a surface: black parts of the canvases add
 * nothing, and the cyan text is bright enough to bloom. The backdrop (frame and grid) is
 * always shown; only the content fades.
 */
export function createHologramMaterial(
  backdropTexture: Texture,
  contentTexture: Texture,
  uniforms: HologramUniforms,
): MeshBasicNodeMaterial {
  const material = new MeshBasicNodeMaterial({
    side: DoubleSide,
    transparent: true,
    depthWrite: false,
    blending: AdditiveBlending,
  });
  const backdrop = texture(backdropTexture, uv()).rgb.mul(TEXT_GLOW);
  const content = texture(contentTexture, uv())
    .rgb.mul(TEXT_GLOW)
    .mul(uniforms.brightness)
    .mul(uniforms.opacity);
  material.colorNode = backdrop.add(content);
  return material;
}
