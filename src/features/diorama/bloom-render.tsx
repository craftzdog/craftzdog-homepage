import { useFrame, useThree } from "@react-three/fiber";
import { useEffect, useMemo } from "react";
import { bloom } from "three/addons/tsl/display/BloomNode.js";
import { pass } from "three/tsl";
import { RenderPipeline, type WebGPURenderer } from "three/webgpu";

const BLOOM_STRENGTH = 0.8;
const BLOOM_RADIUS = 0.4;
const BLOOM_THRESHOLD = 2;
const RENDER_AFTER_SCENE_UPDATES = 1;

type BloomRenderProps = {
  renderer: WebGPURenderer;
};

/**
 * Takes over rendering so that the fire, embers, sparks and lantern glow.
 * Only colours brighter than the threshold bloom, so lit stones and the mug stay crisp.
 */
export function BloomRender({ renderer }: BloomRenderProps) {
  const scene = useThree((state) => state.scene);
  const camera = useThree((state) => state.camera);

  const pipeline = useMemo(() => {
    const renderPipeline = new RenderPipeline(renderer);
    const sceneColor = pass(scene, camera).getTextureNode("output");
    renderPipeline.outputNode = sceneColor.add(
      bloom(sceneColor, BLOOM_STRENGTH, BLOOM_RADIUS, BLOOM_THRESHOLD),
    );
    return renderPipeline;
  }, [renderer, scene, camera]);

  useEffect(() => () => pipeline.dispose(), [pipeline]);

  useFrame(() => {
    pipeline.render();
  }, RENDER_AFTER_SCENE_UPDATES);

  return null;
}
