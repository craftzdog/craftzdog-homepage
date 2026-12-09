import { useFrame, useThree } from "@react-three/fiber";
import { useEffect, useMemo, useState } from "react";
import { bloom } from "three/addons/tsl/display/BloomNode.js";
import type OutlineNode from "three/addons/tsl/display/OutlineNode.js";
import { outline } from "three/addons/tsl/display/OutlineNode.js";
import { color, pass, uniform } from "three/tsl";
import { RenderPipeline, type Object3D, type UniformNode, type WebGPURenderer } from "three/webgpu";
import { dioramaUiStore } from "./diorama-ui-store";
import { edgeGlowFor } from "./edge-glow";
import { createShineSchedule } from "./shine-schedule";

const BLOOM_STRENGTH = 0.8;
const BLOOM_RADIUS = 0.4;
const BLOOM_THRESHOLD = 2;
const RENDER_AFTER_SCENE_UPDATES = 1;

const EDGE_COLOR = "#f6c56b";
const EDGE_STRENGTH = 3;
const EDGE_THICKNESS = 1.5;
const EDGE_GLOW = 0.6;
const NOTHING: ReadonlyArray<Object3D> = [];

/** A clickable object, as the edge glow needs it. */
export type GlowingObject = {
  meshes: ReadonlyArray<Object3D>;
  /** 0 at rest, 1 while highlighted, eased in between */
  highlight: { value: number };
};

type SceneRenderProps = {
  renderer: WebGPURenderer;
  /** The clickable objects, whose outer edges glow when highlighted and shine now and then */
  glowingObjects: ReadonlyArray<GlowingObject>;
};

const showEdges = (
  edges: OutlineNode,
  intensityUniform: UniformNode<"float">,
  objects: ReadonlyArray<Object3D>,
  intensity: number,
) => {
  edges.selectedObjects = [...objects];
  intensityUniform.value = intensity;
};

/**
 * Takes over rendering: the fire, embers, sparks and lantern glow through the bloom, and
 * a clickable object's outer edges glow in campfire amber while it is hovered or tapped,
 * and shine briefly about every ten seconds at each object's own random moment, so a
 * visitor notices what can be clicked. Only colours brighter than the bloom threshold
 * bloom, so lit stones and the mug stay crisp.
 */
export function SceneRender({ renderer, glowingObjects }: SceneRenderProps) {
  const scene = useThree((state) => state.scene);
  const camera = useThree((state) => state.camera);
  const intensity = useMemo(() => uniform(0), []);
  const [schedule] = useState(() =>
    createShineSchedule({ objectCount: glowingObjects.length, laneCount: 1, random: Math.random }),
  );
  const edges = useMemo(
    () =>
      outline(scene, camera, {
        selectedObjects: [],
        edgeThickness: uniform(EDGE_THICKNESS),
        edgeGlow: uniform(EDGE_GLOW),
      }),
    [scene, camera],
  );

  const pipeline = useMemo(() => {
    const renderPipeline = new RenderPipeline(renderer);
    const sceneColor = pass(scene, camera).getTextureNode("output");
    const glowingEdges = edges.visibleEdge.mul(color(EDGE_COLOR)).mul(EDGE_STRENGTH).mul(intensity);
    const lit = sceneColor.add(glowingEdges);
    renderPipeline.outputNode = lit.add(bloom(lit, BLOOM_STRENGTH, BLOOM_RADIUS, BLOOM_THRESHOLD));
    return renderPipeline;
  }, [renderer, scene, camera, edges, intensity]);

  useEffect(() => () => pipeline.dispose(), [pipeline]);

  useFrame(({ clock }) => {
    const [shine = { objectIndex: null, intensity: 0 }] = schedule.step(clock.getElapsedTime());
    const glow = edgeGlowFor({
      highlights: glowingObjects.map((object) => object.highlight.value),
      shine,
      isPanelOpen: dioramaUiStore.getSnapshot().isPanelOpen,
    });
    const objects =
      glow.objectIndex === null ? NOTHING : (glowingObjects[glow.objectIndex]?.meshes ?? NOTHING);
    showEdges(edges, intensity, objects, glow.intensity);
    pipeline.render();
  }, RENDER_AFTER_SCENE_UPDATES);

  return null;
}
