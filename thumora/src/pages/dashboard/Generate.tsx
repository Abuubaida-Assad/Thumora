import { useState, useCallback } from "react";
import toast from "react-hot-toast";
import { useQuery } from "@tanstack/react-query";
import { PromptSection } from "../../components/sections/dashboard/PromptSection";
import { AISettings } from "../../components/sections/dashboard/AISettings";
import { ImagePreview } from "../../components/sections/dashboard/ImagePreview";
import { RecentCreations } from "../../components/sections/dashboard/RecentCreations";
import { UsageCard } from "../../components/sections/dashboard/UsageCard";
import { useAuth } from "../../context/AuthContext";
import { mockGenerateThumbnail, mockGetGallery } from "../../services/mockApi";
import type { GenerationResult } from "../../types";

export default function Generate() {
  const { user } = useAuth();
  const [prompt, setPrompt] = useState("");
  const [style, setStyle] = useState("modern");
  const [aspectRatio, setAspectRatio] = useState("16:9");
  const [quality, setQuality] = useState("2K");
  const [result, setResult] = useState<GenerationResult | null>(null);
  const [isGenerating, setIsGenerating] = useState(false);

  const { data: recentItems = [] } = useQuery({
    queryKey: ["gallery"],
    queryFn: mockGetGallery,
  });

  const handleGenerate = useCallback(async () => {
    if (!prompt.trim()) return;
    setIsGenerating(true);
    setResult(null);
    try {
      const res = await mockGenerateThumbnail(prompt, { style, aspectRatio, quality });
      setResult(res);
      toast.success("Thumbnail generated successfully!");
    } catch {
      toast.error("Generation failed. Please try again.");
    } finally {
      setIsGenerating(false);
    }
  }, [prompt, style, aspectRatio, quality]);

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
