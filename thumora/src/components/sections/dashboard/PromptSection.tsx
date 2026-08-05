import { useState } from "react";
import { Sparkles, Image, Upload } from "lucide-react";
import { motion } from "framer-motion";
import { Textarea } from "../../ui/Textarea";
import { Button } from "../../ui/Button";
import { Badge } from "../../ui/Badge";

const quickPrompts = [
  "Gaming thumbnail with neon effects",
  "Tech review with futuristic background",
  "Finance tips with money charts",
  "Travel vlog with sunset beach",
  "Podcast episode cover art",
];

interface PromptSectionProps {
  value: string;
  onChange: (val: string) => void;
  onGenerate: () => void;
  isGenerating: boolean;
}

export function PromptSection({ value, onChange, onGenerate, isGenerating }: PromptSectionProps) {
  const [referenceImage, setReferenceImage] = useState<File | null>(null);

  return (
    <div className="glass rounded-2xl p-6">
      <div className="mb-4 flex items-center gap-3">
        <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#2563EB]/10">
          <Sparkles size={20} className="text-[#60A5FA]" />
        </div>
        <div>
          <h2 className="text-lg font-semibold text-white">AI Thumbnail Studio</h2>
          <p className="text-sm text-[#94A3B8]">Describe your idea and let AI do the rest</p>
        </div>
      </div>

      <Textarea
        placeholder="Describe your thumbnail idea... e.g., 'epic gaming thumbnail with a dark fantasy castle, neon fire effects, warrior silhouette, cinematic lighting'"
        value={value}
        onChange={(e) => onChange(e.target.value)}
        maxChars={500}
        currentChars={value.length}
      />

      <div className="mt-4 flex flex-wrap gap-2">
        {quickPrompts.map((prompt) => (
          <button
            key={prompt}
            type="button"
            onClick={() => onChange(prompt)}
            className="rounded-full border border-white/[0.08] bg-white/[0.03] px-3 py-1.5 text-xs text-[#94A3B8] hover:border-[#2563EB]/30 hover:text-[#60A5FA] hover:bg-[#2563EB]/5 transition-all cursor-pointer"
          >
            {prompt}
          </button>
        ))}
      </div>

      <div className="mt-4 flex items-center gap-3">
        <label className="flex cursor-pointer items-center gap-2 rounded-[14px] border border-white/[0.08] bg-white/[0.03] px-4 py-2.5 text-sm text-[#94A3B8] hover:border-[#2563EB]/30 hover:text-[#60A5FA] transition-all">
          <Image size={16} />
          Reference
          <input
            type="file"
            accept="image/*"
            className="hidden"
            onChange={(e) => setReferenceImage(e.target.files?.[0] || null)}
          />
        </label>
        <label className="flex cursor-pointer items-center gap-2 rounded-[14px] border border-white/[0.08] bg-white/[0.03] px-4 py-2.5 text-sm text-[#94A3B8] hover:border-[#2563EB]/30 hover:text-[#60A5FA] transition-all">
          <Upload size={16} />
          Face Photo
          <input type="file" accept="image/*" className="hidden" />
        </label>
        {referenceImage && (
          <Badge className="text-[10px]">📎 {referenceImage.name}</Badge>
        )}
      </div>

      <motion.div className="mt-6" whileTap={{ scale: 0.98 }}>
        <Button
          variant="primary"
          size="lg"
          className="w-full bg-gradient-to-r from-[#2563EB] to-[#3B82F6]"
          icon={isGenerating ? undefined : <Sparkles size={18} />}
          disabled={!value.trim() || isGenerating}
          onClick={onGenerate}
        >
          {isGenerating ? "Generating..." : "Generate Thumbnail"}
        </Button>
      </motion.div>
    </div>
  );
}
