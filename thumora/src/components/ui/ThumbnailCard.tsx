import { useState } from "react";
import { motion } from "framer-motion";
import { Download, Trash2, Heart } from "lucide-react";
import type { GenerationResult } from "../../types";
import { cn } from "../../lib/cn";

interface ThumbnailCardProps {
  item: GenerationResult;
  onDownload?: (item: GenerationResult) => void;
  onDelete?: (item: GenerationResult) => void;
  onFavorite?: (item: GenerationResult) => void;
  onClick?: (item: GenerationResult) => void;
  className?: string;
}

export function ThumbnailCard({
  item,
  onDownload,
  onDelete,
  onFavorite,
  onClick,
  className,
}: ThumbnailCardProps) {
  const [isFavorited, setIsFavorited] = useState(false);

  return (
    <motion.div
      className={cn("group relative cursor-pointer", className)}
      whileHover={{ y: -2 }}
      transition={{ duration: 0.2 }}
      onClick={() => onClick?.(item)}
    >
      <div
        className={`aspect-video rounded-xl bg-gradient-to-br ${item.gradient} relative overflow-hidden`}
      >
        <div className="absolute inset-0 flex flex-col items-center justify-center">
          <span className="text-4xl font-extrabold text-white/20 tracking-widest">
            {item.prompt.slice(0, 2).toUpperCase()}
          </span>
          <span className="mt-1 text-xs font-medium text-white/40">{item.aspectRatio}</span>
        </div>

        <div className="absolute inset-0 flex items-center justify-center gap-2 bg-black/60 opacity-0 transition-opacity duration-300 group-hover:opacity-100">
          <button
            type="button"
            onClick={(e) => { e.stopPropagation(); onDownload?.(item); }}
            className="flex h-9 w-9 items-center justify-center rounded-full bg-white/10 text-white hover:bg-white/20"
            aria-label="Download"
          >
            <Download size={16} />
          </button>
          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              setIsFavorited(!isFavorited);
              onFavorite?.(item);
            }}
            className={cn(
              "flex h-9 w-9 items-center justify-center rounded-full text-white",
              isFavorited ? "bg-red-500/30" : "bg-white/10 hover:bg-white/20"
            )}
            aria-label="Favorite"
          >
            <Heart size={16} fill={isFavorited ? "currentColor" : "none"} />
          </button>
          <button
            type="button"
            onClick={(e) => { e.stopPropagation(); onDelete?.(item); }}
            className="flex h-9 w-9 items-center justify-center rounded-full bg-white/10 text-white hover:bg-red-500/30"
            aria-label="Delete"
          >
            <Trash2 size={16} />
          </button>
        </div>

        <div
          className="absolute bottom-2 left-2 h-1.5 w-12 rounded-full opacity-50"
          style={{ background: `linear-gradient(90deg, #3B82F6, transparent)` }}
        />
      </div>

      <div className="mt-2 px-0.5">
        <p className="truncate text-sm font-medium text-white">{item.prompt}</p>
        <div className="mt-1 flex items-center gap-2">
          <span className="rounded-full bg-[#2563EB]/10 px-2 py-0.5 text-[10px] font-medium text-[#60A5FA]">
            {item.style}
          </span>
          <span className="text-[10px] text-white/40">
            {new Date(item.createdAt).toLocaleDateString()}
          </span>
        </div>
      </div>
    </motion.div>
  );
}
