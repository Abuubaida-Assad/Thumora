import { useState } from "react";
import { motion } from "framer-motion";
import toast from "react-hot-toast";
import { useQuery } from "@tanstack/react-query";
import { Download, Trash2, RefreshCw, Clock, CheckCircle2, XCircle } from "lucide-react";
import { mockGetHistory } from "../../services/mockApi";
import { EmptyState } from "../../components/ui/EmptyState";
import { cn } from "../../lib/cn";

export default function History() {
  const [sortOrder] = useState<"newest" | "oldest">("newest");

  const { data: items = [], isLoading } = useQuery({
    queryKey: ["history"],
    queryFn: mockGetHistory,
  });

  const sorted = [...items].sort((a, b) => {
    return sortOrder === "newest"
      ? new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime()
      : new Date(a.createdAt).getTime() - new Date(b.createdAt).getTime();
  });

  if (isLoading) {
    return (
      <div className="space-y-3 animate-pulse">
        {Array.from({ length: 6 }).map((_, i) => (
          <div key={i} className="h-20 rounded-xl bg-white/[0.03]" />
        ))}
      </div>
    );
  }

  if (sorted.length === 0) {
    return (
      <EmptyState
        icon={Clock}
        title="No history yet"
        description="Your generation history will appear here."
      />
    );
  }

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-extrabold text-white">Generation History</h1>
        <p className="text-sm text-[#94A3B8] mt-1">{items.length} total generations</p>
      </div>

      <div className="space-y-2">
        {sorted.map((item, i) => (
          <motion.div
            key={item.id}
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.3, delay: i * 0.05 }}
            className="flex items-center gap-4 rounded-xl border border-white/[0.06] bg-[#111827]/60 p-4"
          >
            <div className={`h-14 w-24 shrink-0 rounded-lg bg-gradient-to-br ${item.gradient} flex items-center justify-center`}>
              <span className="text-sm font-bold text-white/20">{item.prompt.slice(0, 2).toUpperCase()}</span>
            </div>

            <div className="flex-1 min-w-0">
              <p className="truncate text-sm font-medium text-white">{item.prompt}</p>
              <div className="mt-1 flex flex-wrap items-center gap-2">
                <span className="rounded-full bg-[#2563EB]/10 px-2 py-0.5 text-[10px] font-medium text-[#60A5FA]">
                  {item.style}
                </span>
                <span className="text-[10px] text-white/30">
                  {new Date(item.createdAt).toLocaleDateString()} · {new Date(item.createdAt).toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" })}
                </span>
                <span className={cn(
                  "flex items-center gap-1 rounded-full px-2 py-0.5 text-[10px] font-medium",
                  item.status === "completed"
                    ? "bg-[#10B981]/10 text-[#10B981]"
                    : "bg-red-500/10 text-red-400"
                )}>
                  {item.status === "completed" ? <CheckCircle2 size={10} /> : <XCircle size={10} />}
                  {item.status}
                </span>
              </div>
            </div>

            <div className="flex items-center gap-1">
              <button
                type="button"
                onClick={() => toast.success("Download started!")}
                className="flex h-8 w-8 items-center justify-center rounded-lg text-white/40 hover:bg-white/[0.05] hover:text-white transition-colors cursor-pointer"
                aria-label="Download"
              >
                <Download size={14} />
              </button>
              <button
                type="button"
                onClick={() => toast.success("Regenerating...")}
                className="flex h-8 w-8 items-center justify-center rounded-lg text-white/40 hover:bg-white/[0.05] hover:text-white transition-colors cursor-pointer"
                aria-label="Regenerate"
              >
                <RefreshCw size={14} />
              </button>
              <button
                type="button"
                onClick={() => toast.success("Deleted")}
                className="flex h-8 w-8 items-center justify-center rounded-lg text-white/40 hover:bg-red-500/20 hover:text-red-400 transition-colors cursor-pointer"
                aria-label="Delete"
              >
                <Trash2 size={14} />
              </button>
            </div>
          </motion.div>
        ))}
      </div>
    </div>
  );
}
