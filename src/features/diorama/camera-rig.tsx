import { useFrame, useThree } from "@react-three/fiber";
import { useEffect, useLayoutEffect, useMemo, useRef } from "react";
import { Quaternion, Vector3, type OrthographicCamera } from "three/webgpu";
import { fitOrthographicFrustum, orbitAngles, type OrbitAngles } from "./camera-fit";
import { dioramaUiStore } from "./diorama-ui-store";
import { approach } from "./easing";
import { viewExtentOf } from "./view-extent";
import { useAmbientMotion } from "./use-ambient-motion";

const FRAMING_MARGIN = 1.06;
const ORBIT_MAX_DEGREES = 4;
const ORBIT_EASING_PER_SECOND = 3;
const WORLD_UP = new Vector3(0, 1, 0);
const CENTERED: OrbitAngles = { azimuth: 0, elevation: 0 };

type CameraRigProps = {
  position: Vector3;
  quaternion: Quaternion;
  /** The point the orbit turns around, before centring on the framed content */
  focus: Vector3;
  /** Points that must stay on screen at any aspect ratio */
  framingPoints: ReadonlyArray<Vector3>;
};

type FrameExtent = { halfWidth: number; halfHeight: number };

type Orbit = {
  pivot: Vector3;
  offset: Vector3;
  right: Vector3;
  baseQuaternion: Quaternion;
  /** How much of the scene the view must show */
  extent: FrameExtent;
};

const turn = new Quaternion();
const tilt = new Quaternion();

const createOrbit = ({ position, quaternion, focus, framingPoints }: CameraRigProps): Orbit => {
  const forward = new Vector3(0, 0, -1).applyQuaternion(quaternion);
  const right = new Vector3(1, 0, 0).applyQuaternion(quaternion);
  const up = new Vector3(0, 1, 0).applyQuaternion(quaternion);
  const distanceToFocus = focus.clone().sub(position).dot(forward);
  const focusOnAxis = position.clone().addScaledVector(forward, distanceToFocus);
  const framed = viewExtentOf(framingPoints, { origin: focusOnAxis, right, up });
  const pivot = focusOnAxis
    .clone()
    .addScaledVector(right, framed.centerRight)
    .addScaledVector(up, framed.centerUp);
  return {
    pivot,
    offset: position.clone().sub(focusOnAxis),
    right,
    baseQuaternion: quaternion,
    extent: {
      halfWidth: framed.halfWidth * FRAMING_MARGIN,
      halfHeight: framed.halfHeight * FRAMING_MARGIN,
    },
  };
};

const placeCameraOnOrbit = (camera: OrthographicCamera, orbit: Orbit, angles: OrbitAngles) => {
  turn.setFromAxisAngle(WORLD_UP, angles.azimuth);
  tilt.setFromAxisAngle(orbit.right, -angles.elevation);
  const rotation = turn.clone().multiply(tilt);
  camera.position.copy(orbit.offset).applyQuaternion(rotation).add(orbit.pivot);
  camera.quaternion.copy(rotation).multiply(orbit.baseQuaternion);
};

const fitCameraToViewport = (
  camera: OrthographicCamera,
  viewport: { width: number; height: number },
  extent: FrameExtent,
) => {
  const { halfHeight } = fitOrthographicFrustum(viewport.width / viewport.height, extent);
  camera.zoom = viewport.height / (2 * halfHeight);
  camera.updateProjectionMatrix();
};

const easeAngles = (
  current: OrbitAngles,
  target: OrbitAngles,
  deltaSeconds: number,
): OrbitAngles => ({
  azimuth: approach({
    current: current.azimuth,
    target: target.azimuth,
    deltaSeconds,
    ratePerSecond: ORBIT_EASING_PER_SECOND,
  }),
  elevation: approach({
    current: current.elevation,
    target: target.elevation,
    deltaSeconds,
    ratePerSecond: ORBIT_EASING_PER_SECOND,
  }),
});

const usePointerPosition = () => {
  const pointer = useRef({ x: 0, y: 0 });
  useEffect(() => {
    const handlePointerMove = (event: PointerEvent) => {
      pointer.current = {
        x: (event.clientX / window.innerWidth) * 2 - 1,
        y: 1 - (event.clientY / window.innerHeight) * 2,
      };
    };
    window.addEventListener("pointermove", handlePointerMove);
    return () => window.removeEventListener("pointermove", handlePointerMove);
  }, []);
  return pointer;
};

/**
 * Points the orthographic camera the way the model's camera looks, centred on the framing
 * points and keeping all of them in view at any screen size, and turns it a few degrees
 * as the pointer moves, except while the panel is open.
 */
export function CameraRig({ position, quaternion, focus, framingPoints }: CameraRigProps) {
  const camera = useThree((state) => state.camera) as OrthographicCamera;
  const viewport = useThree((state) => state.size);
  const ambientMotion = useAmbientMotion();
  const pointer = usePointerPosition();
  const currentAngles = useRef<OrbitAngles>(CENTERED);
  const orbit = useMemo(
    () => createOrbit({ position, quaternion, focus, framingPoints }),
    [position, quaternion, focus, framingPoints],
  );

  useLayoutEffect(() => {
    fitCameraToViewport(camera, viewport, orbit.extent);
  }, [camera, viewport, orbit]);

  useFrame((_, deltaSeconds) => {
    const followsPointer = ambientMotion && !dioramaUiStore.getSnapshot().isPanelOpen;
    const targetAngles = followsPointer
      ? orbitAngles(pointer.current, ORBIT_MAX_DEGREES)
      : CENTERED;
    currentAngles.current = easeAngles(currentAngles.current, targetAngles, deltaSeconds);
    placeCameraOnOrbit(camera, orbit, currentAngles.current);
  });

  return null;
}
