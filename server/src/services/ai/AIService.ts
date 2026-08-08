import { ApiError } from "../../utils/ApiError.js";
import type { AIProvider } from "./AIProvider.js";
import type { AIGenerateInput, AIGenerateOutput } from "./types.js";
import { getFalConfig } from "../../config/fal.js";

interface GenerationLogEntry {
  timestamp: string;
  userId: string;
  promptLength: number;
  model: string;
  provider: string;
  duration: number;
  success: boolean;
  requestId?: string;
  errorCode?: string | undefined;
  errorMessage?: string;
}

export class AIService {
  constructor(private provider: AIProvider) {}

  async generateThumbnail(
    input: AIGenerateInput,
    userId: string,
  ): Promise<AIGenerateOutput> {
    const startTime = Date.now();
    const promptLength = input.prompt.length;
    const falConfig = getFalConfig();

    try {
      const result = await this.provider.generateThumbnail(input);

      logGeneration({
        timestamp: new Date().toISOString(),
        userId,
        promptLength,
        model: falConfig.modelId,
        provider: this.provider.name,
        duration: Date.now() - startTime,
        success: true,
        requestId: result.requestId,
      });

      return result;
    } catch (error) {
      const duration = Date.now() - startTime;

      if (error instanceof ApiError) {
        const logEntry: GenerationLogEntry = {
          timestamp: new Date().toISOString(),
          userId,
          promptLength,
          model: falConfig.modelId,
          provider: this.provider.name,
          duration,
          success: false,
          errorMessage: error.message,
        };
        if (error.code) {
          logEntry.errorCode = error.code;
        }
        logGeneration(logEntry);
        throw error;
      }

      const message =
        error instanceof Error ? error.message : "Unknown error";

      logGeneration({
        timestamp: new Date().toISOString(),
        userId,
        promptLength,
        model: falConfig.modelId,
        provider: this.provider.name,
        duration,
        success: false,
        errorCode: "INTERNAL_ERROR",
        errorMessage: message,
      });

      throw new ApiError("AI generation failed. Please try again.", 500, "INTERNAL_ERROR");
    }
  }

  getProviderName(): string {
    return this.provider.name;
  }
}

function logGeneration(entry: GenerationLogEntry): void {
  const level = entry.success ? "info" : "warn";
  console[level](
    `[${entry.timestamp}] GENERATE | user=${entry.userId} | ` +
      `provider=${entry.provider} | model=${entry.model} | ` +
      `promptLen=${entry.promptLength} | duration=${entry.duration}ms | ` +
      `success=${entry.success}` +
      (entry.requestId ? ` | requestId=${entry.requestId}` : "") +
      (entry.errorCode ? ` | code=${entry.errorCode}` : "") +
      (entry.errorMessage ? ` | error="${entry.errorMessage}"` : ""),
  );
}
