import dracoWasmUrl from "three/addons/libs/draco/gltf/draco_decoder.wasm?url";
import dracoWrapperUrl from "three/addons/libs/draco/gltf/draco_wasm_wrapper.js?url";

/** The voxel campsite model, Draco-compressed. */
export const MODEL_URL = "/models/campfire.glb";

/**
 * The glTF build of the Draco decoder that ships with three.js, bundled with the site,
 * for `DRACOLoader.setDecoderPath`.
 */
export const DRACO_DECODER_PATHS = { js: dracoWrapperUrl, wasm: dracoWasmUrl };

/** The files the scene fetches before it can draw: the model and the Draco decoder. */
export const SCENE_ASSET_URLS: ReadonlyArray<string> = [MODEL_URL, dracoWrapperUrl, dracoWasmUrl];
