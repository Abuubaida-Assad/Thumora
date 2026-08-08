import { useState, useEffect, useCallback } from "react";
import { useQuery } from "@tanstack/react-query";
import { PromptSection } from "../../components/sections/dashboard/PromptSection";
import { AISettings } from "../../components/sections/dashboard/AISettings";
import { ImagePreview } from "../../components/sections/dashboard/ImagePreview";
import { RecentCreations } from "../../components/sections/dashboard/RecentCreations";
import { UsageCard } from "../../components/sections/dashboard/UsageCard";
import { useAuth } from "../../context/AuthContext";
import { getThumbnails } from "../../api/thumbnailApi";
import { useGenerateThumbnail } from "../../hooks/useGenerateThumbnail";
import type { GenerationResult, ThumbnailResponse } from "../../types";

function toGenerationResult(t: ThumbnailResponse): GenerationResult {
  return {
    id: t.id,
    prompt: t.prompt,
    imageUrl: t.generatedImages[0] ?? "",
    gradient: t.gradient || "from-blue-900 via-blue-700 to-cyan-500",
    style: t.style,
    aspectRatio: t.aspectRatio,
    quality: "HD",
    createdAt: t.createdAt,
    status: t.status,
  };
}

export default function Generate() {
  const { user } = useAuth();
  const [prompt, setPrompt] = useState("");
  const [style, setStyle] = useState("Gaming");
  const [aspectRatio, setAspectRatio] = useState("16:9");
  const [quality, setQuality] = useState("HD");
  const [result, setResult] = useState<GenerationResult | null>(null);

  const { isGenerating, result: genResult, generate } = useGenerateThumbnail();

  useEffect(() => {
    if (genResult) {
      setResult({
        id: genResult.id,
        prompt,
        imageUrl: genResult.imageUrl,
        gradient: "from-blue-900 via-blue-700 to-cyan-500",
        style,
        aspectRatio,
        quality: "HD",
        createdAt: new Date().toISOString(),
        status: "completed",
      });
    }
  }, [genResult]); // Only sync when genResult changes

  const { data: recentItems = [] } = useQuery({
    queryKey: ["gallery"],
    queryFn: async () => {
      const res = await getThumbnails({ limit: "4" });
      return res.data.map(toGenerationResult);
    },
  });

  const handleGenerate = useCallback(async () => {
    if (!prompt.trim() || isGenerating) return;
    setResult(null);

    await generate({
      prompt: prompt.trim(),
      style,
      aspectRatio,
    });
  }, [prompt, style, aspectRatio, isGenerating, generate]);

  return (
    <div className="space-y-6">
      <div className="grid grid-cols-1 gap-6 lg:grid-cols-3">
        <div className="lg:col-span-2 space-y-4">
          <PromptSection
            value={prompt}
            onChange={setPrompt}
            onGenerate={handleGenerate}
            isGenerating={isGenerating}
          />
          <AISettings
            style={style}
            onStyleChange={setStyle}
            aspectRatio={aspectRatio}
            onAspectRatioChange={setAspectRatio}
            quality={quality}
            onQualityChange={setQuality}
          />
        </div>
        <div className="lg:col-span-1">
          <div className="lg:sticky lg:top-20">
            <ImagePreview result={result} isGenerating={isGenerating} />
          </div>
        </div>
      </div>

      <RecentCreations items={recentItems} />
      <UsageCard user={user} />
    </div>
  );
}
