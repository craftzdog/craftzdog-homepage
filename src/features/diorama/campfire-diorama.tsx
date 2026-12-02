import { useFrame, useLoader, type ThreeEvent } from "@react-three/fiber";
import { useEffect, useMemo } from "react";
import { DRACOLoader } from "three/addons/loaders/DRACOLoader.js";
import { GLTFLoader } from "three/addons/loaders/GLTFLoader.js";
import type { Object3D, WebGPURenderer } from "three/webgpu";
import { CameraRig } from "./camera-rig";
import { CampfireFlame } from "./campfire-flame";
import { DRACO_DECODER_PATHS, MODEL_URL } from "./diorama-assets";
import { findLinkForNodeName, type DioramaLink } from "./diorama-links";
import { dioramaUiStore } from "./diorama-ui-store";
import { updateDriftingParticle } from "./drifting-particles";
import { approach } from "./easing";
import { fireFlicker, lanternFlicker } from "./flicker";
import { LabelTracker } from "./label-tracker";
import { LanternGlare } from "./lantern-glare";
import { GroundGrid } from "./walls/ground-grid";
import { HologramWalls } from "./walls/hologram-walls";
import { createFlickerUniforms, type FlickerUniforms } from "./materials";
import { smokeOpacity, sparkOpacity } from "./particle-cycle";
import { prepareCampfireScene, type CampfireScene } from "./prepare-campfire-scene";
import { SceneRender } from "./scene-render";
import { clickPointerType, resolveSelectIntent } from "./select-intent";

const HIGHLIGHT_FADE_PER_SECOND = 10;

const useDracoDecoder = (loader: GLTFLoader) => {
  const dracoLoader = new DRACOLoader();
  dracoLoader.setDecoderPath(DRACO_DECODER_PATHS);
  loader.setDRACOLoader(dracoLoader);
};

const animateCampfire = (
  campfire: CampfireScene,
  flicker: FlickerUniforms,
  timeSeconds: number,
  deltaSeconds: number,
) => {
  flicker.fire.value = fireFlicker(timeSeconds);
  flicker.lantern.value = lanternFlicker(timeSeconds);
  for (const particle of campfire.smoke) {
    updateDriftingParticle(particle, timeSeconds, smokeOpacity);
  }
  for (const particle of campfire.sparks) {
    updateDriftingParticle(particle, timeSeconds, sparkOpacity);
  }
  const { highlightedId } = dioramaUiStore.getSnapshot();
  for (const target of campfire.targets) {
    target.highlight.value = approach({
      current: target.highlight.value,
      target: target.link.id === highlightedId ? 1 : 0,
      deltaSeconds,
      ratePerSecond: HIGHLIGHT_FADE_PER_SECOND,
    });
  }
};

const linkUnderPointer = (object: Object3D) => findLinkForNodeName(object.name);

const isTouch = (event: ThreeEvent<PointerEvent | MouseEvent>) =>
  "pointerType" in event.nativeEvent && event.nativeEvent.pointerType === "touch";

const handlePointerMove = (event: ThreeEvent<PointerEvent>) => {
  const link = linkUnderPointer(event.object);
  if (!link || isTouch(event)) {
    return;
  }
  event.stopPropagation();
  dioramaUiStore.highlight(link.id);
};

const handlePointerOut = (event: ThreeEvent<PointerEvent>) => {
  const link = linkUnderPointer(event.object);
  if (link && !isTouch(event)) {
    dioramaUiStore.clearHighlight(link.id);
  }
};

type PointerDownRecord = { pointerType: string | null };

const createPointerDownHandler =
  (lastPointerDown: PointerDownRecord) => (event: ThreeEvent<PointerEvent>) => {
    lastPointerDown.pointerType = event.nativeEvent.pointerType;
  };

const createClickHandler =
  (onOpen: (link: DioramaLink) => void, lastPointerDown: PointerDownRecord) =>
  (event: ThreeEvent<MouseEvent>) => {
    const link = linkUnderPointer(event.object);
    if (!link) {
      return;
    }
    event.stopPropagation();
    const intent = resolveSelectIntent({
      pointerType: clickPointerType(event.nativeEvent, lastPointerDown.pointerType),
      selectedId: link.id,
      highlightedId: dioramaUiStore.getSnapshot().highlightedId,
    });
    if (intent === "open") {
      onOpen(link);
    } else {
      dioramaUiStore.highlight(link.id);
    }
  };

type CampfireDioramaProps = {
  /** Called once the model has loaded and is on screen */
  onReady: () => void;
  /** Called when the visitor opens an object's link */
  onOpen: (link: DioramaLink) => void;
  /** Each object's label, by link id; the scene keeps them next to their objects */
  labels: ReadonlyMap<string, HTMLElement>;
  /** Draws the scene once it has started; `null` until then */
  renderer: WebGPURenderer | null;
};

/**
 * The voxel campsite: the model, its flame, smoke, sparks, flickering lights and camera.
 * Hovering an object highlights it; clicking it, or tapping it twice, opens its link.
 * The clickable objects' edges glow while highlighted and shine now and then.
 */
export function CampfireDiorama({ onReady, onOpen, labels, renderer }: CampfireDioramaProps) {
  const gltf = useLoader(GLTFLoader, MODEL_URL, useDracoDecoder);
  const flicker = useMemo(() => createFlickerUniforms(), []);
  const campfire = useMemo(() => prepareCampfireScene(gltf, flicker), [gltf, flicker]);
  const lastPointerDown = useMemo<PointerDownRecord>(() => ({ pointerType: null }), []);
  const handlePointerDown = useMemo(
    () => createPointerDownHandler(lastPointerDown),
    [lastPointerDown],
  );
  const handleClick = useMemo(
    () => createClickHandler(onOpen, lastPointerDown),
    [onOpen, lastPointerDown],
  );

  useEffect(() => {
    onReady();
  }, [onReady]);

  useFrame(({ clock }, deltaSeconds) => {
    animateCampfire(campfire, flicker, clock.getElapsedTime(), deltaSeconds);
  });

  return (
    <>
      <primitive
        object={campfire.root}
        onPointerDown={handlePointerDown}
        onPointerMove={handlePointerMove}
        onPointerOut={handlePointerOut}
        onClick={handleClick}
      />
      <CampfireFlame center={campfire.fireCenter} />
      <LanternGlare center={campfire.lanternGlowCenter} flicker={flicker} />
      <HologramWalls placements={campfire.walls} />
      <GroundGrid placement={campfire.groundGrid} />
      {renderer && <SceneRender renderer={renderer} glowingObjects={campfire.targets} />}
      <LabelTracker targets={campfire.targets} labels={labels} />
      <CameraRig
        position={campfire.cameraPosition}
        quaternion={campfire.cameraQuaternion}
        focus={campfire.fireCenter}
        framingPoints={campfire.framingPoints}
      />
    </>
  );
}
