import { useState } from "react";
import { motion } from "framer-motion";
import { useNavigate } from "react-router-dom";
import { useQuery } from "@tanstack/react-query";
import { LayoutGrid, Wand2 } from "lucide-react";
import { mockGetTemplates } from "../../services/mockApi";
import { Button } from "../../components/ui/Button";
import { cn } from "../../lib/cn";

const categories = ["All", "Gaming", "Tech", "Education", "Finance", "Food", "Fitness", "Travel", "Business", "Podcast", "Lifestyle"];

export default function Templates() {
  const [selectedCategory, setSelectedCategory] = useState("All");
  const navigate = useNavigate();

  const { data: templates = [] } = useQuery({
    queryKey: ["templates"],
    queryFn: mockGetTemplates,
  });

  const filtered = selectedCategory === "All"
    ? templates
    : templates.filter((t) => t.category === selectedCategory);

  const handleUseTemplate = (name: string) => {
    navigate(`/dashboard/generate?template=${encodeURIComponent(name)}`);
  };

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-extrabold text-white">Templates</h1>
        <p className="text-sm text-[#94A3B8] mt-1">Browse industry-leading thumbnail templates</p>
      </div>

      <div className="flex flex-wrap gap-2">
        {categories.map((cat) => (
          <button
            key={cat}
            type="button"
            onClick={() => setSelectedCategory(cat)}
            className={cn(
              "rounded-full px-4 py-2 text-sm font-medium transition-all cursor-pointer",
              selectedCategory === cat
                ? "bg-[#2563EB] text-white shadow-[0_0_16px_rgba(37,99,235,0.25)]"
                : "bg-white/[0.04] text-[#94A3B8] hover:text-white hover:bg-white/[0.08] border border-white/[0.06]"
            )}
          >
            {cat}
          </button>
        ))}
      </div>

      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4"
      >
        {filtered.map((template, i) => (
          <motion.div
            key={template.id}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.3, delay: i * 0.05 }}
            className="group relative cursor-pointer"
          >
            <div className={`aspect-video rounded-xl bg-gradient-to-br ${template.gradient} relative overflow-hidden`}>
              <div className="absolute inset-0 flex flex-col items-center justify-center">
                <span className="text-4xl font-extrabold text-white/20 tracking-widest">
                  {template.name.slice(0, 2).toUpperCase()}
                </span>
                <span className="mt-1 text-xs font-medium text-white/40">{template.category}</span>
              </div>

              <div className="absolute inset-0 flex flex-col items-center justify-center gap-3 bg-black/60 opacity-0 transition-opacity duration-300 group-hover:opacity-100">
                <span className="text-sm font-semibold text-white">{template.name}</span>
                <Button
                  variant="white"
                  size="sm"
                  icon={<Wand2 size={14} />}
                  onClick={() => handleUseTemplate(template.name)}
                >
                  Use Template
                </Button>
              </div>

              <div className="absolute bottom-2 left-2 h-1.5 w-12 rounded-full opacity-50" style={{ background: template.accent }} />
            </div>
          </motion.div>
        ))}
      </motion.div>

      {filtered.length === 0 && (
        <div className="flex flex-col items-center justify-center py-20">
          <LayoutGrid size={48} className="text-white/10" />
          <p className="mt-4 text-sm text-[#94A3B8]">No templates in this category yet</p>
        </div>
      )}
    </div>
  );
}
