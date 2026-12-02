import { useMemo } from "react";
import { Sprite, type Vector3 } from "three/webgpu";
import { createLanternGlareMaterial, type FlickerUniforms } from "./materials";

const GLARE_DIAMETER_METERS = 2.2;

type LanternGlareProps = {
  center: Vector3;
  flicker: FlickerUniforms;
};

/** A soft halo around the lantern glass that flickers with the lantern. */
export function LanternGlare({ center, flicker }: LanternGlareProps) {
  const glare = useMemo(() => {
    const sprite = new Sprite(createLanternGlareMaterial(flicker));
    sprite.position.copy(center);
    sprite.scale.setScalar(GLARE_DIAMETER_METERS);
    sprite.renderOrder = 1;
    return sprite;
  }, [center, flicker]);

  return <primitive object={glare} />;
}
