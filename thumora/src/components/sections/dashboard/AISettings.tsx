import { Select } from "../../ui/Select";
import { cn } from "../../../lib/cn";

const styleOptions = [
  { value: "modern", label: "Modern" },
  { value: "gaming", label: "Gaming" },
  { value: "business", label: "Business" },
  { value: "tech", label: "Tech" },
  { value: "minimal", label: "Minimal" },
  { value: "cartoon", label: "Cartoon" },
  { value: "finance", label: "Finance" },
  { value: "travel", label: "Travel" },
];

const ratios = ["16:9", "1:1", "9:16"];
const qualities = ["HD", "2K", "4K"];

interface AISettingsProps {
  style: string;
  onStyleChange: (v: string) => void;
  aspectRatio: string;
  onAspectRatioChange: (v: string) => void;
  quality: string;
  onQualityChange: (v: string) => void;
}

export function AISettings({
  style,
  onStyleChange,
  aspectRatio,
  onAspectRatioChange,
  quality,
  onQualityChange,
}: AISettingsProps) {
  return (
    <div className="glass rounded-2xl p-6 mt-4">
      <h3 className="mb-4 text-sm font-semibold text-white">AI Settings</h3>

      <Select
        label="Style"
        options={styleOptions}
        value={style}
        onChange={onStyleChange}
        className="mb-4"
      />

      <div className="mb-4">
        <label className="mb-1.5 block text-sm font-medium text-[#94A3B8]">Aspect Ratio</label>
        <div className="flex gap-2">
          {ratios.map((r) => (
            <button
              key={r}
              type="button"
              onClick={() => onAspectRatioChange(r)}
              className={cn(
                "flex-1 rounded-xl py-2 text-sm font-medium transition-all cursor-pointer",
                aspectRatio === r
                  ? "bg-[#2563EB]/20 text-[#60A5FA] border border-[#2563EB]/30"
                  : "bg-white/[0.03] text-[#94A3B8] border border-white/[0.06] hover:border-white/[0.16]"
              )}
            >
              {r}
            </button>
          ))}
        </div>
      </div>

      <div>
        <label className="mb-1.5 block text-sm font-medium text-[#94A3B8]">Quality</label>
        <div className="flex gap-2">
          {qualities.map((q) => (
            <button
              key={q}
              type="button"
              onClick={() => onQualityChange(q)}
              className={cn(
                "flex-1 rounded-xl py-2 text-sm font-medium transition-all cursor-pointer",
                quality === q
                  ? "bg-[#2563EB]/20 text-[#60A5FA] border border-[#2563EB]/30"
                  : "bg-white/[0.03] text-[#94A3B8] border border-white/[0.06] hover:border-white/[0.16]"
              )}
            >
              {q}
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}
