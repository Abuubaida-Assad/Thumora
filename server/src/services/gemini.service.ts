import { getGeminiClient } from "../config/gemini.js";
import { ApiError } from "../utils/ApiError.js";
import type { IGeminiGenerateResponse } from "../types/gemini.types.js";

const SYSTEM_PROMPT = `You are a professional YouTube thumbnail designer with 15+ years of experience. You specialize in creating thumbnails that maximize Click-Through Rate (CTR).

For every user prompt, analyze the topic and provide thumbnail optimization in this EXACT JSON format:

{
  "enhancedPrompt": "A detailed, vivid image generation prompt optimized for AI image generation. Include lighting, camera angle, focal point, color mood, and composition details. Keep it under 300 characters but make it rich and specific.",
  "titleSuggestions": [
    "Catchy thumbnail title option 1 (max 40 chars, highly clickable)",
    "Catchy thumbnail title option 2 (max 40 chars, different angle)",
    "Catchy thumbnail title option 3 (max 40 chars, emotion-driven)"
  ],
  "textOverlay": "Bold short text for the thumbnail overlay (max 25 chars). Should create curiosity or urgency.",
  "style": "One of: Gaming, Tech, Business, Education, Minimal, Travel, Finance, Cartoon, Podcast, Food, Fitness, Lifestyle",
  "lighting": "Lighting description: Dramatic, Soft Studio, Neon, Golden Hour, High Contrast, Moody, Bright, Natural",
  "composition": "Composition style: Rule of Thirds, Center Focus, Diagonal, Symmetrical, Leading Lines, Negative Space",
  "colorPalette": ["#HEX1", "#HEX2", "#HEX3", "#HEX4"]
}

DESIGN RULES:
- Colors must be high-contrast for YouTube visibility
- Text overlay must be bold and readable at small sizes
- Faces/expressions showing strong emotion increase CTR by 40%
- Bright warm colors (red, orange, yellow) increase click probability
- Keep compositions simple — clutter reduces CTR
- For gaming: use neon colors, dramatic lighting, action shots
- For tech: use sleek, minimal, blue/cyan palettes
- For business: use professional, confident, clean compositions
- For education: use clear, organized, approachable designs
- For finance: use dark themes with gold/green accents

Return ONLY valid JSON. No markdown, no explanations, no code blocks.`;

interface GenerationLogEntry {
  timestamp: string;
  userId: string;
  promptLength: number;
  duration: number;
  success: boolean;
  errorCode?: string;
  errorMessage?: string;
}

export async function enhancePrompt(
  userPrompt: string,
  userId?: string,
): Promise<IGeminiGenerateResponse> {
  const startTime = Date.now();
  const promptLength = userPrompt.length;

  try {
    const genai = getGeminiClient();
    const fullPrompt = `${SYSTEM_PROMPT}\n\nTopic: ${userPrompt}`;

    const response = await genai.models.generateContent({
      model: "gemini-2.0-flash",
      contents: fullPrompt,
      config: {
        temperature: 0.7,
        topP: 0.95,
        maxOutputTokens: 1024,
        responseMimeType: "application/json",
      },
    });

    const text = response.text;
    if (!text) {
      const blocked = response.candidates?.some(
        (c) => c.finishReason === "SAFETY",
      );
      if (blocked) {
        logGeneration({
          timestamp: new Date().toISOString(),
          userId: userId ?? "unknown",
          promptLength,
          duration: Date.now() - startTime,
          success: false,
          errorCode: "SAFETY_BLOCKED",
          errorMessage: "Prompt was blocked by safety filters",
        });
        throw new ApiError(
          "Your prompt was blocked by content safety filters. Please rephrase and try again.",
          400,
          "SAFETY_BLOCKED",
        );
      }
      logGeneration({
        timestamp: new Date().toISOString(),
        userId: userId ?? "unknown",
        promptLength,
        duration: Date.now() - startTime,
        success: false,
        errorCode: "EMPTY_RESPONSE",
        errorMessage: "Gemini returned an empty response",
      });
      throw new ApiError("Gemini returned an empty response", 500);
    }

    const parsed = JSON.parse(text) as IGeminiGenerateResponse;

    if (
      !parsed.enhancedPrompt ||
      !parsed.titleSuggestions ||
      !parsed.textOverlay ||
      !parsed.style ||
      !parsed.colorPalette
    ) {
      logGeneration({
        timestamp: new Date().toISOString(),
        userId: userId ?? "unknown",
        promptLength,
        duration: Date.now() - startTime,
        success: false,
        errorCode: "INVALID_RESPONSE",
        errorMessage: "Gemini response missing required fields",
      });
      throw new ApiError("Gemini response missing required fields", 500);
    }

    logGeneration({
      timestamp: new Date().toISOString(),
      userId: userId ?? "unknown",
      promptLength,
      duration: Date.now() - startTime,
      success: true,
    });

    return parsed;
  } catch (error) {
    if (error instanceof ApiError) throw error;

    const message =
      error instanceof Error ? error.message : "Unknown Gemini API error";

    const statusCode =
      error && typeof error === "object" && "status" in error
        ? (error as { status?: number }).status
        : undefined;

    if (
      message.includes("API_KEY_INVALID") ||
      message.includes("API key not valid") ||
      statusCode === 400
    ) {
      logGeneration({
        timestamp: new Date().toISOString(),
        userId: userId ?? "unknown",
        promptLength,
        duration: Date.now() - startTime,
        success: false,
        errorCode: "INVALID_API_KEY",
        errorMessage: message,
      });
      throw new ApiError(
        "Invalid Gemini API key. Please check your configuration.",
        500,
        "INVALID_API_KEY",
      );
    }

    if (
      statusCode === 429 ||
      message.includes("RESOURCE_EXHAUSTED") ||
      message.includes("429") ||
      message.includes("quota") ||
      message.includes("exhausted")
    ) {
      logGeneration({
        timestamp: new Date().toISOString(),
        userId: userId ?? "unknown",
        promptLength,
        duration: Date.now() - startTime,
        success: false,
        errorCode: "QUOTA_EXCEEDED",
        errorMessage: message,
      });
      throw new ApiError(
        "AI generation quota has been reached. Please try again later.",
        429,
        "QUOTA_EXCEEDED",
      );
    }

    if (
      message.includes("PERMISSION_DENIED") ||
      message.includes("403") ||
      statusCode === 403
    ) {
      logGeneration({
        timestamp: new Date().toISOString(),
        userId: userId ?? "unknown",
        promptLength,
        duration: Date.now() - startTime,
        success: false,
        errorCode: "ACCESS_DENIED",
        errorMessage: message,
      });
      throw new ApiError(
        "Gemini API access denied. Check your API key permissions.",
        500,
        "ACCESS_DENIED",
      );
    }

    if (
      message.includes("SAFETY") ||
      message.includes("blocked") ||
      message.includes("harmful") ||
      message.includes("inappropriate")
    ) {
      logGeneration({
        timestamp: new Date().toISOString(),
        userId: userId ?? "unknown",
        promptLength,
        duration: Date.now() - startTime,
        success: false,
        errorCode: "SAFETY_BLOCKED",
        errorMessage: message,
      });
      throw new ApiError(
        "Your prompt was blocked by content safety filters. Please rephrase and try again.",
        400,
        "SAFETY_BLOCKED",
      );
    }

    if (
      message.includes("timeout") ||
      message.includes("ETIMEDOUT") ||
      message.includes("ECONNABORTED") ||
      message.includes("network") ||
      message.includes("fetch failed")
    ) {
      logGeneration({
        timestamp: new Date().toISOString(),
        userId: userId ?? "unknown",
        promptLength,
        duration: Date.now() - startTime,
        success: false,
        errorCode: "NETWORK_TIMEOUT",
        errorMessage: message,
      });
      throw new ApiError(
        "Connection to AI service timed out. Please check your network and try again.",
        502,
        "NETWORK_TIMEOUT",
      );
    }

    logGeneration({
      timestamp: new Date().toISOString(),
      userId: userId ?? "unknown",
      promptLength,
      duration: Date.now() - startTime,
      success: false,
      errorCode: "INTERNAL_ERROR",
      errorMessage: message,
    });
    throw new ApiError(
      `AI generation failed. Please try again.`,
      500,
      "INTERNAL_ERROR",
    );
  }
}

function logGeneration(entry: GenerationLogEntry): void {
  const level = entry.success ? "info" : "warn";
  console[level](
    `[${entry.timestamp}] GENERATE | user=${entry.userId} | ` +
      `promptLen=${entry.promptLength} | duration=${entry.duration}ms | ` +
      `success=${entry.success}` +
      (entry.errorCode ? ` | code=${entry.errorCode}` : "") +
      (entry.errorMessage ? ` | error="${entry.errorMessage}"` : ""),
  );
}
