import { useState } from "react";
import { motion } from "framer-motion";
import toast from "react-hot-toast";
import { useQuery } from "@tanstack/react-query";
import { Search, SlidersHorizontal, ArrowUpDown, ImageIcon } from "lucide-react";
import { getThumbnails } from "../../api/thumbnailApi";
import { ThumbnailCard } from "../../components/ui/ThumbnailCard";
import { Modal } from "../../components/ui/Modal";
import { EmptyState } from "../../components/ui/EmptyState";
import type { ThumbnailResponse } from "../../types";

function toGenerationResult(t: ThumbnailResponse) {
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

export default function Gallery() {
  const [search, setSearch] = useState("");
  const [selectedItem, setSelectedItem] = useState<ReturnType<typeof toGenerationResult> | null>(null);

  const { data: items = [], isLoading } = useQuery({
    queryKey: ["gallery"],
    queryFn: async () => {
      const res = await getThumbnails();
      return res.data.map(toGenerationResult);
    },
  });

  const filtered = items.filter((item) =>
    item.prompt.toLowerCase().includes(search.toLowerCase()),
  );

  if (isLoading) {
    return (
      <div className="animate-pulse space-y-4">
        <div className="h-8 w-48 rounded-lg bg-white/[0.05]" />
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
          {Array.from({ length: 8 }).map((_, i) => (
            <div key={i} className="aspect-video rounded-xl bg-white/[0.03]" />
          ))}
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="text-2xl font-extrabold text-white">My Gallery</h1>
          <p className="text-sm text-[#94A3B8] mt-1">{items.length} thumbnails</p>
        </div>
        <div className="flex items-center gap-2">
          <div className="relative flex-1 sm:w-64">
            <Search size={16} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-white/30" />
            <input
              type="text"
              placeholder="Search thumbnails..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="w-full rounded-[14px] border border-white/[0.08] bg-white/[0.04] py-2 pl-10 pr-4 text-sm text-white placeholder:text-white/30 focus:border-[#2563EB]/50 focus:outline-none"
            />
          </div>
          <button className="flex items-center gap-1.5 rounded-[14px] border border-white/[0.08] bg-white/[0.04] px-3 py-2 text-sm text-[#94A3B8] hover:text-white transition-colors cursor-pointer">
            <SlidersHorizontal size={14} />
            Filter
          </button>
          <button className="flex items-center gap-1.5 rounded-[14px] border border-white/[0.08] bg-white/[0.04] px-3 py-2 text-sm text-[#94A3B8] hover:text-white transition-colors cursor-pointer">
            <ArrowUpDown size={14} />
            Sort
          </button>
        </div>
      </div>

      {filtered.length === 0 ? (
        <EmptyState
          icon={ImageIcon}
          title="No thumbnails yet"
          description="Generate your first thumbnail to see it here."
        />
      ) : (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4"
        >
          {filtered.map((item, i) => (
            <motion.div
              key={item.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.3, delay: i * 0.05 }}
            >
              <ThumbnailCard
                item={item}
                onDownload={() => toast.success("Download started!")}
                onDelete={() => toast.success("Thumbnail deleted")}
                onClick={() => setSelectedItem(item)}
              />
            </motion.div>
          ))}
        </motion.div>
      )}

      <Modal
        isOpen={!!selectedItem}
        onClose={() => setSelectedItem(null)}
        title={selectedItem?.prompt}
      >
        {selectedItem && (
          <div className="space-y-4">
            <div className={`aspect-video rounded-xl bg-gradient-to-br ${selectedItem.gradient} flex items-center justify-center`}>
              <span className="text-6xl font-extrabold text-white/20">
                {selectedItem.prompt.slice(0, 2).toUpperCase()}
              </span>
            </div>
            <div className="flex flex-wrap gap-2">
              <span className="rounded-full bg-[#2563EB]/10 px-3 py-1 text-xs font-medium text-[#60A5FA]">{selectedItem.style}</span>
              <span className="rounded-full bg-white/[0.05] px-3 py-1 text-xs font-medium text-[#94A3B8]">{selectedItem.aspectRatio}</span>
              <span className="rounded-full bg-white/[0.05] px-3 py-1 text-xs font-medium text-[#94A3B8]">{selectedItem.quality}</span>
              <span className="rounded-full bg-white/[0.05] px-3 py-1 text-xs font-medium text-[#94A3B8]">
                {new Date(selectedItem.createdAt).toLocaleDateString()}
              </span>
            </div>
          </div>
        )}
      </Modal>
    </div>
  );
}
