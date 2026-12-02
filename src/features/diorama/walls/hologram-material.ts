import { color, float, texture, uniform, uv } from "three/tsl";
import {
  AdditiveBlending,
  DoubleSide,
  MeshBasicNodeMaterial,
  type Texture,
  type UniformNode,
} from "three/webgpu";

const TEXT_GLOW = 2.6;
const SWEEP_LINE_COLOR = "#7df9ff";
const SWEEP_LINE_GLOW = 3;
const SWEEP_LINE_SHARPNESS = 80;

/** Uniforms shared by both walls, updated every frame. */
export type HologramUniforms = {
  /** The content's visibility: 0 hidden, 1 fully shown */
  opacity: UniformNode<"float">;
  /** How far the scanline has swept down: 0 at the top, 1 when done */
  sweep: UniformNode<"float">;
  /** Dimmer for the welcome message, full for a preview */
  brightness: UniformNode<"float">;
};

/** Creates the walls' uniforms, starting hidden with no sweep. */
export function createHologramUniforms(): HologramUniforms {
  return { opacity: uniform(0), sweep: uniform(1), brightness: uniform(1) };
}

/**
 * Light drawn onto the scene rather than a surface: black parts of the canvases add
 * nothing, and the cyan text is bright enough to bloom. The backdrop (frame and grid) is
 * always shown; only the content fades, and content below the sweeping scanline stays
 * hidden until the line passes it.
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
  const lineHeight = float(1).sub(uniforms.sweep);
  const revealed = uv().y.greaterThanEqual(lineHeight).select(float(1), float(0));
  const sweepLine = uv()
    .y.sub(lineHeight)
    .abs()
    .mul(-SWEEP_LINE_SHARPNESS)
    .exp()
    .mul(float(1).sub(uniforms.sweep));
  const backdrop = texture(backdropTexture, uv()).rgb.mul(TEXT_GLOW);
  const content = texture(contentTexture, uv())
    .rgb.mul(TEXT_GLOW)
    .mul(uniforms.brightness)
    .mul(revealed)
    .mul(uniforms.opacity);
  material.colorNode = backdrop
    .add(content)
    .add(color(SWEEP_LINE_COLOR).mul(sweepLine).mul(SWEEP_LINE_GLOW));
  return material;
}
