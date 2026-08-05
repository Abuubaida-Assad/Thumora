import type { GenerationResult, TemplateItem } from "../types";

const gradients = [
  "from-blue-900 via-blue-700 to-cyan-500",
  "from-slate-800 via-blue-800 to-blue-600",
  "from-blue-950 via-indigo-800 to-blue-500",
  "from-cyan-900 via-blue-700 to-sky-400",
  "from-slate-900 via-blue-800 to-blue-500",
  "from-blue-950 via-blue-700 to-blue-400",
];

function randomGradient() {
  return gradients[Math.floor(Math.random() * gradients.length)] || gradients[0];
}

function fakeId() {
  return "gen_" + Math.random().toString(36).slice(2, 10);
}

export async function mockGenerateThumbnail(
  prompt: string,
  options: { style?: string; aspectRatio?: string; quality?: string }
): Promise<GenerationResult> {
  await new Promise((r) => setTimeout(r, 2000));

  return {
    id: fakeId(),
    prompt,
    imageUrl: "",
    gradient: randomGradient(),
    style: options.style || "Modern",
    aspectRatio: options.aspectRatio || "16:9",
    quality: options.quality || "2K",
    createdAt: new Date().toISOString(),
    status: "completed",
  };
}

const mockGalleryItems: GenerationResult[] = Array.from({ length: 8 }, (_, i) => ({
  id: `gallery_${i}`,
  prompt: ["Gaming thumbnail with neon castle", "Tech review with futuristic background", "Finance tips with money charts", "Travel vlog with sunset beach", "Fitness motivation with gym background", "Cooking recipe with fresh ingredients", "Podcast episode cover art", "Education tutorial with chalkboard"][i] || "Custom thumbnail",
  imageUrl: "",
  gradient: gradients[i % gradients.length] || gradients[0],
  style: ["Gaming", "Modern", "Business", "Minimal"][i % 4] || "Modern",
  aspectRatio: "16:9",
  quality: "2K",
  createdAt: new Date(Date.now() - i * 3600000).toISOString(),
  status: "completed",
}));

export async function mockGetGallery(): Promise<GenerationResult[]> {
  await new Promise((r) => setTimeout(r, 600));
  return mockGalleryItems;
}

const mockHistoryItems: GenerationResult[] = Array.from({ length: 12 }, (_, i) => ({
  id: `hist_${i}`,
  prompt: `Thumbnail generation ${i + 1} for YouTube video`,
  imageUrl: "",
  gradient: gradients[i % gradients.length] || gradients[0],
  style: ["Gaming", "Modern", "Business", "Tech", "Minimal", "Cartoon"][i % 6] || "Modern",
  aspectRatio: ["16:9", "1:1", "9:16"][i % 3] || "16:9",
  quality: ["HD", "2K", "4K"][i % 3] || "2K",
  createdAt: new Date(Date.now() - i * 7200000).toISOString(),
  status: (["completed", "completed", "completed", "failed"] as const)[i % 4] || "completed",
}));

export async function mockGetHistory(): Promise<GenerationResult[]> {
  await new Promise((r) => setTimeout(r, 600));
  return mockHistoryItems;
}

const mockTemplates: TemplateItem[] = [
  { id: "t1", category: "Gaming", name: "Epic Gaming", gradient: "from-blue-900 via-blue-700 to-cyan-500", accent: "#06B6D4" },
  { id: "t2", category: "Tech", name: "Tech Review", gradient: "from-blue-950 via-indigo-800 to-blue-500", accent: "#6366F1" },
  { id: "t3", category: "Finance", name: "Finance Tips", gradient: "from-slate-800 via-blue-800 to-blue-600", accent: "#3B82F6" },
  { id: "t4", category: "Travel", name: "Travel Vlog", gradient: "from-cyan-900 via-blue-700 to-sky-400", accent: "#38BDF8" },
  { id: "t5", category: "Fitness", name: "Fitness Pro", gradient: "from-slate-900 via-blue-800 to-blue-500", accent: "#2563EB" },
  { id: "t6", category: "Education", name: "Education Hub", gradient: "from-blue-950 via-blue-700 to-blue-400", accent: "#60A5FA" },
  { id: "t7", category: "Business", name: "Business Pro", gradient: "from-slate-900 via-blue-800 to-cyan-500", accent: "#06B6D4" },
  { id: "t8", category: "Food", name: "Food & Recipe", gradient: "from-stone-900 via-blue-800 to-sky-400", accent: "#38BDF8" },
  { id: "t9", category: "Podcast", name: "Podcast Cover", gradient: "from-blue-950 via-indigo-800 to-blue-400", accent: "#818CF8" },
  { id: "t10", category: "Lifestyle", name: "Lifestyle Vlog", gradient: "from-blue-900 via-cyan-800 to-sky-400", accent: "#7DD3FC" },
  { id: "t11", category: "Gaming", name: "Retro Gaming", gradient: "from-slate-800 via-blue-700 to-cyan-500", accent: "#22D3EE" },
  { id: "t12", category: "Tech", name: "AI & Future", gradient: "from-blue-950 via-blue-800 to-blue-500", accent: "#3B82F6" },
];

export async function mockGetTemplates(): Promise<TemplateItem[]> {
  await new Promise((r) => setTimeout(r, 400));
  return mockTemplates;
}
