import { fal } from "@fal-ai/client";
import { config } from "./env.js";

let initialized = false;

export function getFalConfig() {
  return {
    modelId: process.env["FAL_MODEL_ID"] ?? "fal-ai/flux/dev",
    imageSize:
      (process.env["FAL_IMAGE_SIZE"] as
        | "square_hd"
        | "square"
        | "portrait_4_3"
        | "portrait_16_9"
        | "landscape_4_3"
        | "landscape_16_9"
        | undefined) ?? "landscape_16_9",
    numImages: parseInt(process.env["FAL_NUM_IMAGES"] ?? "1", 10),
    guidanceScale: parseFloat(process.env["FAL_GUIDANCE_SCALE"] ?? "3.5"),
    numInferenceSteps: parseInt(
      process.env["FAL_NUM_INFERENCE_STEPS"] ?? "28",
      10,
    ),
    outputFormat: (process.env["FAL_OUTPUT_FORMAT"] ?? "jpeg") as
      | "jpeg"
      | "png",
  } as const;
}

export function initFalClient(): void {
  if (initialized) return;

  if (!config.falKey) {
    throw new Error(
      "FAL_KEY is not configured. Add it to your .env file.",
    );
  }

  fal.config({
    credentials: config.falKey,
  });

  initialized = true;
}
