import { fal } from "@fal-ai/client";
import { initFalClient, getFalConfig } from "../../config/fal.js";
import { ApiError } from "../../utils/ApiError.js";
import type { AIProvider } from "./AIProvider.js";
import type { AIGenerateInput, AIGenerateOutput } from "./types.js";

export class FalProvider implements AIProvider {
  readonly name = "Fal.ai";

  constructor() {
    initFalClient();
  }

  async generateThumbnail(input: AIGenerateInput): Promise<AIGenerateOutput> {
    const startTime = Date.now();
    const falConfig = getFalConfig();

    const imageSize = this.mapAspectRatio(input.aspectRatio);

    try {
      const result = await fal.subscribe(falConfig.modelId, {
        input: {
          prompt: input.prompt,
          image_size: imageSize,
          num_inference_steps: falConfig.numInferenceSteps,
          guidance_scale: falConfig.guidanceScale,
          num_images: input.numImages ?? falConfig.numImages,
          output_format: falConfig.outputFormat,
          enable_safety_checker: true,
        },
        logs: true,
      });

      const generationTime = Date.now() - startTime;

      if (!result.data?.images?.length) {
        throw new ApiError(
          "AI generation completed but returned no images",
          500,
          "AI_GENERATION_FAILED",
        );
      }

      const images = result.data.images.map((img: { url: string; width: number; height: number; content_type: string }) => ({
        url: img.url,
        width: img.width,
        height: img.height,
        contentType: img.content_type,
      }));

      return {
        images,
        model: falConfig.modelId,
        provider: this.name,
        generationTime,
        requestId: result.requestId,
        seed: result.data.seed,
      };
    } catch (error) {
      if (error instanceof ApiError) throw error;

      const message =
        error instanceof Error ? error.message : "Unknown Fal.ai API error";

      const statusCode =
        error && typeof error === "object" && "status" in error
          ? (error as { status?: number }).status
          : undefined;

      const body =
        error && typeof error === "object" && "body" in error
          ? (error as { body?: { detail?: string } }).body
          : undefined;

      const detail = body?.detail ?? message;

      if (
        statusCode === 401 ||
        message.includes("Unauthorized") ||
        message.includes("invalid api key")
      ) {
        throw new ApiError(
          "Invalid Fal.ai API key. Please check your configuration.",
          500,
          "INVALID_API_KEY",
        );
      }

      if (
        statusCode === 429 ||
        message.includes("rate limit") ||
        message.includes("Rate limit") ||
        message.includes("too many requests")
      ) {
        throw new ApiError(
          "AI generation rate limit reached. Please wait and try again.",
          429,
          "RATE_LIMITED",
        );
      }

      if (
        statusCode === 403 ||
        message.includes("Forbidden") ||
        detail.includes("balance") ||
        detail.includes("locked") ||
        detail.includes("Locked")
      ) {
        throw new ApiError(
          `Fal.ai: ${detail}`,
          500,
          "AI_SERVICE_ERROR",
        );
      }

      if (
        message.includes("timeout") ||
        message.includes("ETIMEDOUT") ||
        message.includes("ECONNABORTED") ||
        message.includes("fetch failed")
      ) {
        throw new ApiError(
          "Connection to AI service timed out. Please check your network.",
          502,
          "NETWORK_TIMEOUT",
        );
      }

      if (
        message.includes("NSFW") ||
        message.includes("safety") ||
        message.includes("blocked") ||
        message.includes("inappropriate")
      ) {
        throw new ApiError(
          "Your prompt was blocked by safety filters. Please rephrase and try again.",
          400,
          "SAFETY_BLOCKED",
        );
      }

      throw new ApiError(detail, 500, "INTERNAL_ERROR");
    }
  }

  private mapAspectRatio(
    aspectRatio?: string,
  ):
    | "square_hd"
    | "square"
    | "portrait_4_3"
    | "portrait_16_9"
    | "landscape_4_3"
    | "landscape_16_9" {
    switch (aspectRatio) {
      case "1:1":
        return "square";
      case "9:16":
        return "portrait_16_9";
      case "4:3":
        return "landscape_4_3";
      case "16:9":
      default:
        return "landscape_16_9";
    }
  }
}
