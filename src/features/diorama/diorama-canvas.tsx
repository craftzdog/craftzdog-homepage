import { Canvas, type GLProps } from "@react-three/fiber";
import { Suspense, useCallback, useState } from "react";
import { WebGPURenderer } from "three/webgpu";
import { BloomRender } from "./bloom-render";
import { CampfireDiorama } from "./campfire-diorama";
import type { DioramaLink } from "./diorama-links";
import { dioramaUiStore } from "./diorama-ui-store";
import { NIGHT_SKY_COLOR } from "./night-sky";

const CAMERA_CLIP = { near: 0.1, far: 200 };
const DEVICE_PIXEL_RATIO_RANGE: [number, number] = [1, 2];

type AsyncRendererFactory = Extract<GLProps, (defaultProps: never) => Promise<object>>;

const clearHighlight = () => dioramaUiStore.clearHighlight();

type DioramaCanvasProps = {
  onReady: () => void;
  onOpen: (link: DioramaLink) => void;
  labels: ReadonlyMap<string, HTMLElement>;
};

/**
 * The WebGPU canvas the diorama renders into. It falls back to WebGL 2 on browsers
 * without WebGPU, and renders colours as authored, with no tone mapping.
 * Tapping the sky or the ground clears the highlight.
 */
export function DioramaCanvas({ onReady, onOpen, labels }: DioramaCanvasProps) {
  const [renderer, setRenderer] = useState<WebGPURenderer | null>(null);
  const createRenderer = useCallback<AsyncRendererFactory>(async ({ canvas }) => {
    const webGPURenderer = new WebGPURenderer({
      canvas: canvas as HTMLCanvasElement,
      antialias: true,
    });
    await webGPURenderer.init();
    setRenderer(webGPURenderer);
    return webGPURenderer;
  }, []);

  return (
    <Canvas
      flat
      orthographic
      dpr={DEVICE_PIXEL_RATIO_RANGE}
      camera={CAMERA_CLIP}
      gl={createRenderer}
      onPointerMissed={clearHighlight}
    >
      <color attach="background" args={[NIGHT_SKY_COLOR]} />
      <Suspense fallback={null}>
        <CampfireDiorama onReady={onReady} onOpen={onOpen} labels={labels} />
        {renderer && <BloomRender renderer={renderer} />}
      </Suspense>
    </Canvas>
  );
}
