import "@fontsource/dotgothic16/latin-400.css";

import { useFrame, useThree } from "@react-three/fiber";
import { useEffect, useMemo, useRef, useState } from "react";
import {
  CanvasTexture,
  Mesh,
  NearestFilter,
  PlaneGeometry,
  SRGBColorSpace,
  type UniformNode,
} from "three/webgpu";
import { approach } from "../easing";
import { DIORAMA_LINKS } from "../diorama-links";
import { dioramaUiStore } from "../diorama-ui-store";
import { NO_HOVER_QUERY } from "../use-ambient-motion";
import { useMediaQuery } from "../use-media-query";
import {
  WALL_CANVAS_WIDTH,
  WALL_FONT,
  drawLeftWall,
  drawRightWall,
  drawWallBackdrop,
  wallCanvasHeight,
} from "./draw-wall";
import {
  createHologramMaterial,
  createHologramUniforms,
  type HologramUniforms,
} from "./hologram-material";
import { wallContentFor, type WallContent } from "./wall-content";
import type { WallPlacement, WallPlacements } from "./wall-geometry";
import {
  INITIAL_WALL_TRANSITION,
  stepWallTransition,
  wallOpacity,
  type WallTransition,
} from "./wall-transition";

const WELCOME_BRIGHTNESS = 0.55;
const PREVIEW_BRIGHTNESS = 1;
const BEHIND_PANEL_BRIGHTNESS = 0.5;
const BRIGHTNESS_EASING_PER_SECOND = 14;

type Thumbnails = ReadonlyMap<string, HTMLImageElement>;

const loadImage = async (url: string): Promise<HTMLImageElement> => {
  const image = new Image();
  image.src = url;
  await image.decode();
  return image;
};

const loadWallAssets = async (): Promise<Thumbnails> => {
  const [, ...images] = await Promise.all([
    document.fonts.load(WALL_FONT),
    ...DIORAMA_LINKS.map((link) => loadImage(link.preview.thumbnailUrl)),
  ]);
  return new Map(
    images.map((image, index) => [DIORAMA_LINKS[index]?.preview.thumbnailUrl ?? "", image]),
  );
};

type Wall = {
  mesh: Mesh;
  /** The layer that holds the changing content; the backdrop is drawn once */
  context: CanvasRenderingContext2D;
  texture: CanvasTexture;
};

type WallLayer = {
  context: CanvasRenderingContext2D;
  texture: CanvasTexture;
};

const createWallLayer = (placement: WallPlacement): WallLayer => {
  const canvas = document.createElement("canvas");
  canvas.width = WALL_CANVAS_WIDTH;
  canvas.height = wallCanvasHeight(placement.width, placement.height);
  const context = canvas.getContext("2d");
  if (!context) {
    throw new Error("The hologram walls need a 2D canvas context.");
  }
  const texture = new CanvasTexture(canvas);
  texture.colorSpace = SRGBColorSpace;
  texture.magFilter = NearestFilter;
  texture.minFilter = NearestFilter;
  texture.generateMipmaps = false;
  return { context, texture };
};

const createWall = (placement: WallPlacement, uniforms: HologramUniforms): Wall => {
  const backdrop = createWallLayer(placement);
  drawWallBackdrop(backdrop.context);
  const content = createWallLayer(placement);
  const mesh = new Mesh(
    new PlaneGeometry(placement.width, placement.height),
    createHologramMaterial(backdrop.texture, content.texture, uniforms),
  );
  mesh.position.set(placement.center.x, placement.center.y, placement.center.z);
  mesh.rotation.y = placement.rotationY;
  mesh.raycast = () => {};
  return { mesh, context: content.context, texture: content.texture };
};

const drawWalls = (
  walls: { left: Wall; right: Wall },
  content: WallContent,
  thumbnails: Thumbnails,
) => {
  drawLeftWall(walls.left.context, content);
  const thumbnail = content.thumbnailUrl ? thumbnails.get(content.thumbnailUrl) : undefined;
  drawRightWall(walls.right.context, content, thumbnail);
  walls.left.texture.needsUpdate = true;
  walls.right.texture.needsUpdate = true;
};

const markWallContent = (canvas: HTMLCanvasElement, key: string) => {
  canvas.dataset.wallContent = key;
};

const setUniform = (node: UniformNode<"float">, value: number) => {
  node.value = value;
};

const targetBrightness = (content: WallContent, isPanelOpen: boolean) => {
  if (isPanelOpen) {
    return BEHIND_PANEL_BRIGHTNESS;
  }
  return content.thumbnailUrl ? PREVIEW_BRIGHTNESS : WELCOME_BRIGHTNESS;
};

type HologramWallsProps = {
  placements: WallPlacements;
};

/**
 * Two hologram walls on the island's far edges. At rest they welcome the visitor and
 * explain how to explore; while an object is highlighted, they preview its page, and while
 * the panel is open, they keep previewing that page, dimmed.
 * The current content's key is on the canvas as `data-wall-content`.
 */
export function HologramWalls({ placements }: HologramWallsProps) {
  const canvasElement = useThree((state) => state.gl.domElement);
  const isTouch = useMediaQuery(NO_HOVER_QUERY);
  const [thumbnails, setThumbnails] = useState<Thumbnails | null>(null);
  const transition = useRef<WallTransition>(INITIAL_WALL_TRANSITION);
  const uniforms = useMemo(() => createHologramUniforms(), []);
  const walls = useMemo(
    () => ({
      left: createWall(placements.left, uniforms),
      right: createWall(placements.right, uniforms),
    }),
    [placements, uniforms],
  );

  useEffect(() => {
    let isCurrent = true;
    loadWallAssets()
      .then((loaded) => {
        if (isCurrent) {
          setThumbnails(loaded);
        }
      })
      .catch(() => {
        if (isCurrent) {
          setThumbnails(new Map());
        }
      });
    return () => {
      isCurrent = false;
    };
  }, []);

  useFrame((_, deltaSeconds) => {
    if (!thumbnails) {
      return;
    }
    const { highlightedId, panelPageId, isPanelOpen } = dioramaUiStore.getSnapshot();
    const content = wallContentFor({ highlightedId, panelPageId, isTouch });
    const step = stepWallTransition(transition.current, {
      targetKey: content.key,
      deltaSeconds,
    });
    transition.current = step.state;
    if (step.redrawKey) {
      drawWalls(walls, content, thumbnails);
      markWallContent(canvasElement, step.redrawKey);
    }
    setUniform(uniforms.opacity, wallOpacity(step.state));
    setUniform(
      uniforms.brightness,
      approach({
        current: uniforms.brightness.value,
        target: targetBrightness(content, isPanelOpen),
        deltaSeconds,
        ratePerSecond: BRIGHTNESS_EASING_PER_SECOND,
      }),
    );
  });

  return (
    <>
      <primitive object={walls.left.mesh} />
      <primitive object={walls.right.mesh} />
    </>
  );
}
