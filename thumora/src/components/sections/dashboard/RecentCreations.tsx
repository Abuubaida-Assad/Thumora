import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";
import { useNavigate } from "react-router-dom";
import { ThumbnailCard } from "../../ui/ThumbnailCard";
import type { GenerationResult } from "../../../types";

interface RecentCreationsProps {
  items: GenerationResult[];
}

export function RecentCreations({ items }: RecentCreationsProps) {
  const navigate = useNavigate();

  return (
    <div className="mt-8">
      <div className="flex items-center justify-between mb-4">
        <h3 className="text-lg font-semibold text-white">Recent Generations</h3>
        <button
          type="button"
          onClick={() => navigate("/dashboard/gallery")}
          className="flex items-center gap-1 text-sm text-[#60A5FA] hover:text-[#3B82F6] transition-colors cursor-pointer"
        >
          View All
          <ArrowRight size={14} />
        </button>
      </div>

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {items.slice(0, 4).map((item, i) => (
          <motion.div
            key={item.id}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4, delay: i * 0.1 }}
          >
            <ThumbnailCard
              item={item}
              onClick={() => navigate("/dashboard/gallery")}
            />
          </motion.div>
        ))}
      </div>
    </div>
  );
}
