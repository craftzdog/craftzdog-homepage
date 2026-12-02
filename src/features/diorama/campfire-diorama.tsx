import { useFrame, useLoader } from "@react-three/fiber";
import { useEffect, useMemo } from "react";
import { DRACOLoader } from "three/addons/loaders/DRACOLoader.js";
import { GLTFLoader } from "three/addons/loaders/GLTFLoader.js";
import { CameraRig } from "./camera-rig";
import { CampfireFlame } from "./campfire-flame";
import { updateDriftingParticle } from "./drifting-particles";
import { fireFlicker, lanternFlicker } from "./flicker";
import { LanternGlare } from "./lantern-glare";
import { createFlickerUniforms, type FlickerUniforms } from "./materials";
import { smokeOpacity, sparkOpacity } from "./particle-cycle";
import { prepareCampfireScene, type CampfireScene } from "./prepare-campfire-scene";

const MODEL_URL = "/models/campfire.glb";
const DRACO_DECODER_PATH = "/draco/";

const useDracoDecoder = (loader: GLTFLoader) => {
  const dracoLoader = new DRACOLoader();
  dracoLoader.setDecoderPath(DRACO_DECODER_PATH);
  loader.setDRACOLoader(dracoLoader);
};

const animateCampfire = (
  campfire: CampfireScene,
  flicker: FlickerUniforms,
  timeSeconds: number,
) => {
  flicker.fire.value = fireFlicker(timeSeconds);
  flicker.lantern.value = lanternFlicker(timeSeconds);
  for (const particle of campfire.smoke) {
    updateDriftingParticle(particle, timeSeconds, smokeOpacity);
  }
  for (const particle of campfire.sparks) {
    updateDriftingParticle(particle, timeSeconds, sparkOpacity);
  }
};

type CampfireDioramaProps = {
  /** Called once the model has loaded and is on screen */
  onReady: () => void;
};

/** The voxel campsite: the model, its flame, smoke, sparks, flickering lights and camera. */
export function CampfireDiorama({ onReady }: CampfireDioramaProps) {
  const gltf = useLoader(GLTFLoader, MODEL_URL, useDracoDecoder);
  const flicker = useMemo(() => createFlickerUniforms(), []);
  const campfire = useMemo(() => prepareCampfireScene(gltf, flicker), [gltf, flicker]);

  useEffect(() => {
    onReady();
  }, [onReady]);

  useFrame(({ clock }) => {
    animateCampfire(campfire, flicker, clock.getElapsedTime());
  });

  return (
    <>
      <primitive object={campfire.root} />
      <CampfireFlame center={campfire.fireCenter} />
      <LanternGlare center={campfire.lanternGlowCenter} flicker={flicker} />
      <CameraRig
        position={campfire.cameraPosition}
        quaternion={campfire.cameraQuaternion}
        focus={campfire.fireCenter}
      />
    </>
  );
}
