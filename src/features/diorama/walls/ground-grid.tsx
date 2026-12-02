import { useMemo } from "react";
import { attribute, color } from "three/tsl";
import {
  AdditiveBlending,
  BufferAttribute,
  BufferGeometry,
  LineBasicNodeMaterial,
  LineSegments,
} from "three/webgpu";
import { groundGridLines } from "./ground-grid-lines";
import type { GroundGridPlacement } from "./wall-geometry";

const GRID_COLOR = "#7df9ff";
const GRID_BRIGHTNESS = 0.35;

const createGroundGrid = (placement: GroundGridPlacement) => {
  const lines = groundGridLines(placement);
  const geometry = new BufferGeometry();
  geometry.setAttribute("position", new BufferAttribute(lines.positions, 3));
  geometry.setAttribute("fade", new BufferAttribute(lines.fade, 1));
  const material = new LineBasicNodeMaterial({
    transparent: true,
    depthWrite: false,
    blending: AdditiveBlending,
  });
  material.colorNode = color(GRID_COLOR).mul(attribute("fade", "float")).mul(GRID_BRIGHTNESS);
  const grid = new LineSegments(geometry, material);
  grid.raycast = () => {};
  return grid;
};

type GroundGridProps = {
  placement: GroundGridPlacement;
};

/** A faint hologram grid on the floor, continuing the walls' grid and fading into the night. */
export function GroundGrid({ placement }: GroundGridProps) {
  const grid = useMemo(() => createGroundGrid(placement), [placement]);
  return <primitive object={grid} />;
}
