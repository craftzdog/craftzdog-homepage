import { useFrame, useThree } from "@react-three/fiber";
import { Vector3, type Camera } from "three/webgpu";
import type { CampfireTarget } from "./prepare-campfire-scene";

const projected = new Vector3();

const placeLabel = (
  label: HTMLElement,
  anchor: Vector3,
  camera: Camera,
  viewport: { width: number; height: number },
) => {
  projected.copy(anchor).project(camera);
  const x = ((projected.x + 1) / 2) * viewport.width;
  const y = ((1 - projected.y) / 2) * viewport.height;
  label.style.transform = `translate(${x}px, ${y}px)`;
};

type LabelTrackerProps = {
  targets: ReadonlyArray<CampfireTarget>;
  /** Each object's label element, by link id */
  labels: ReadonlyMap<string, HTMLElement>;
};

/** Keeps every object's label above its object as the camera moves. */
export function LabelTracker({ targets, labels }: LabelTrackerProps) {
  const viewport = useThree((state) => state.size);

  useFrame(({ camera }) => {
    for (const target of targets) {
      const label = labels.get(target.link.id);
      if (label) {
        placeLabel(label, target.labelAnchor, camera, viewport);
      }
    }
  });

  return null;
}
