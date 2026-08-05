import { motion } from "framer-motion";
import { Image, Download, Share2, Copy, RefreshCw, Maximize2 } from "lucide-react";
import type { GenerationResult } from "../../../types";
import { Loader } from "../../ui/Loader";
import { Button } from "../../ui/Button";

interface ImagePreviewProps {
  result: GenerationResult | null;
  isGenerating: boolean;
}

export function ImagePreview({ result, isGenerating }: ImagePreviewProps) {
  if (isGenerating) {
    return (
      <div className="glass rounded-2xl p-8 flex flex-col items-center justify-center min-h-[400px]">
        <Loader size="lg" text="AI is creating your thumbnail..." />
        <div className="mt-4 flex gap-1.5">
          {[0, 0.2, 0.4].map((delay, i) => (
            <motion.div
              key={i}
              className="h-2 w-2 rounded-full bg-[#3B82F6]"
              animate={{ scale: [0, 1, 0], opacity: [0, 1, 0] }}
              transition={{ duration: 1.2, repeat: Infinity, delay, ease: "easeInOut" }}
            />
          ))}
        </div>
      </div>
    );
  }

  if (!result) {
    return (
      <div className="glass rounded-2xl p-8 flex flex-col items-center justify-center min-h-[400px]">
        <div className="mb-4 flex h-16 w-16 items-center justify-center rounded-2xl bg-[#2563EB]/10">
          <Image size={32} className="text-[#60A5FA]" />
        </div>
        <h3 className="text-lg font-semibold text-white mb-1">Your Thumbnail Appears Here</h3>
        <p className="text-sm text-[#94A3B8] text-center max-w-xs">
          Describe your idea on the left and click generate to see your AI-powered thumbnail.
        </p>
      </div>
    );
  }

  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.95 }}
      animate={{ opacity: 1, scale: 1 }}
      className="glass rounded-2xl overflow-hidden"
    >
      <div className={`aspect-video bg-gradient-to-br ${result.gradient} flex items-center justify-center`}>
        <div className="text-center">
          <span className="text-6xl font-extrabold text-white/20 tracking-widest">
            {result.prompt.slice(0, 2).toUpperCase()}
          </span>
          <p className="mt-2 text-xs font-medium text-white/40">{result.aspectRatio}</p>
        </div>
      </div>

      <div className="p-4">
        <p className="text-sm text-[#94A3B8] truncate">{result.prompt}</p>
        <div className="mt-1 flex items-center gap-2">
          <span className="rounded-full bg-[#2563EB]/10 px-2 py-0.5 text-[10px] font-medium text-[#60A5FA]">
            {result.style}
          </span>
          <span className="rounded-full bg-[#10B981]/10 px-2 py-0.5 text-[10px] font-medium text-[#10B981]">
            {result.quality}
          </span>
        </div>

        <div className="mt-4 grid grid-cols-2 gap-2">
          <Button variant="secondary" size="sm" icon={<Download size={14} />} className="justify-center">
            Download
          </Button>
          <Button variant="secondary" size="sm" icon={<Share2 size={14} />} className="justify-center">
            Share
          </Button>
          <Button variant="secondary" size="sm" icon={<Copy size={14} />} className="justify-center">
            Copy Prompt
          </Button>
          <Button variant="secondary" size="sm" icon={<RefreshCw size={14} />} className="justify-center">
            Regenerate
          </Button>
        </div>

        <div className="mt-2">
          <Button variant="ghost" size="sm" icon={<Maximize2 size={14} />} className="w-full justify-center">
            Upscale to 4K
          </Button>
        </div>
      </div>
    </motion.div>
  );
}
