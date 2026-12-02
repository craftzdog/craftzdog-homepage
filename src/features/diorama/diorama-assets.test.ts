import { existsSync } from "node:fs";
import { join } from "node:path";
import { describe, expect, it } from "vite-plus/test";
import { DRACO_DECODER_PATHS, MODEL_URL, SCENE_ASSET_URLS } from "./diorama-assets";

describe("diorama assets", () => {
  it("serves the model from public/", () => {
    expect(existsSync(join(process.cwd(), "public", MODEL_URL))).toBe(true);
  });

  it("uses the glTF build of three's Draco decoder", () => {
    expect(DRACO_DECODER_PATHS.js).toMatch(
      /draco\/gltf\/draco_wasm_wrapper\.js|draco_wasm_wrapper-/,
    );
    expect(DRACO_DECODER_PATHS.wasm).toMatch(/draco\/gltf\/draco_decoder\.wasm|draco_decoder-/);
  });

  it("preloads the model and both decoder files", () => {
    expect(SCENE_ASSET_URLS).toEqual([MODEL_URL, DRACO_DECODER_PATHS.js, DRACO_DECODER_PATHS.wasm]);
  });
});
