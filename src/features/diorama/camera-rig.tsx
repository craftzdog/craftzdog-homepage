import { useFrame, useThree } from "@react-three/fiber";
import { useEffect, useLayoutEffect, useMemo, useRef } from "react";
import { Quaternion, Vector3, type OrthographicCamera } from "three/webgpu";
import { fitOrthographicFrustum, orbitAngles, type OrbitAngles } from "./camera-fit";
import { approach } from "./easing";
import { useAmbientMotion } from "./use-ambient-motion";

const ISLAND_EXTENT = { halfWidth: 5.75, halfHeight: 4.3125 };
const ORBIT_MAX_DEGREES = 4;
const ORBIT_EASING_PER_SECOND = 3;
const WORLD_UP = new Vector3(0, 1, 0);
const CENTERED: OrbitAngles = { azimuth: 0, elevation: 0 };

type CameraRigProps = {
  position: Vector3;
  quaternion: Quaternion;
  /** The point the orbit turns around */
  focus: Vector3;
};

type Orbit = {
  pivot: Vector3;
  offset: Vector3;
  right: Vector3;
  baseQuaternion: Quaternion;
};

const turn = new Quaternion();
const tilt = new Quaternion();

const createOrbit = (position: Vector3, quaternion: Quaternion, focus: Vector3): Orbit => {
  const forward = new Vector3(0, 0, -1).applyQuaternion(quaternion);
  const distanceToPivot = focus.clone().sub(position).dot(forward);
  const pivot = position.clone().addScaledVector(forward, distanceToPivot);
  return {
    pivot,
    offset: position.clone().sub(pivot),
    right: new Vector3(1, 0, 0).applyQuaternion(quaternion),
    baseQuaternion: quaternion,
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
) => {
  const { halfHeight } = fitOrthographicFrustum(viewport.width / viewport.height, ISLAND_EXTENT);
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
 * Places the orthographic camera where the model's camera is, keeps the whole island
 * in view at any screen size, and turns it a few degrees as the pointer moves.
 */
export function CameraRig({ position, quaternion, focus }: CameraRigProps) {
  const camera = useThree((state) => state.camera) as OrthographicCamera;
  const viewport = useThree((state) => state.size);
  const ambientMotion = useAmbientMotion();
  const pointer = usePointerPosition();
  const currentAngles = useRef<OrbitAngles>(CENTERED);
  const orbit = useMemo(
    () => createOrbit(position, quaternion, focus),
    [position, quaternion, focus],
  );

  useLayoutEffect(() => {
    fitCameraToViewport(camera, viewport);
  }, [camera, viewport]);

  useFrame((_, deltaSeconds) => {
    const targetAngles = ambientMotion ? orbitAngles(pointer.current, ORBIT_MAX_DEGREES) : CENTERED;
    currentAngles.current = easeAngles(currentAngles.current, targetAngles, deltaSeconds);
    placeCameraOnOrbit(camera, orbit, currentAngles.current);
  });

  return null;
}
