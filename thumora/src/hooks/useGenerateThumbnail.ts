import { useState, useCallback } from "react";
import toast from "react-hot-toast";
import { generateThumbnail } from "../api/thumbnailApi";
import type { ThumbnailGenerateResponse } from "../types";

interface UseGenerateThumbnailReturn {
  isGenerating: boolean;
  result: ThumbnailGenerateResponse | null;
  error: string | null;
  generate: (params: {
    prompt: string;
    title?: string;
    style: string;
    aspectRatio: string;
  }) => Promise<void>;
  reset: () => void;
}

type ErrorWithCode = Error & { code?: string };

function getToastMessage(err: ErrorWithCode): string {
  switch (err.code) {
    case "QUOTA_EXCEEDED":
      return "AI generation quota has been reached. Please try again later.";
    case "INVALID_API_KEY":
      return "AI service is not configured. Please contact support.";
    case "NETWORK_TIMEOUT":
      return "Connection to AI service timed out. Check your network and try again.";
    case "SAFETY_BLOCKED":
      return "Your prompt was blocked by safety filters. Please rephrase and try again.";
    case "ACCESS_DENIED":
      return "AI service access denied. Please contact support.";
    case "RATE_LIMITED":
      return "Rate limit reached. Please wait and try again.";
    case "INTERNAL_ERROR":
      return "AI generation failed. Please try again.";
    default:
      return err.message;
  }
}

export function useGenerateThumbnail(): UseGenerateThumbnailReturn {
  const [isGenerating, setIsGenerating] = useState(false);
  const [result, setResult] = useState<ThumbnailGenerateResponse | null>(null);
  const [error, setError] = useState<string | null>(null);

  const generate = useCallback(
    async (params: {
      prompt: string;
      title?: string;
      style: string;
      aspectRatio: string;
    }) => {
      if (!params.prompt.trim()) return;

      setIsGenerating(true);
      setError(null);
      setResult(null);

      try {
        const data = await generateThumbnail(params);
        setResult(data);
        toast.success("Thumbnail generated successfully!");
      } catch (err: unknown) {
        const typedErr = err as ErrorWithCode;
        const message = getToastMessage(typedErr);
        setError(message);
        toast.error(message);
      } finally {
        setIsGenerating(false);
      }
    },
    [],
  );

  const reset = useCallback(() => {
    setResult(null);
    setError(null);
  }, []);

  return { isGenerating, result, error, generate, reset };
}
