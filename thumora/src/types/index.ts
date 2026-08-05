export interface AuthUser {
  id: string;
  email: string;
  name: string;
  avatar: string;
  plan: "starter" | "pro" | "business";
  creditsRemaining: number;
  storageUsed: number;
  storageLimit: number;
}

export interface GenerationResult {
  id: string;
  prompt: string;
  imageUrl: string;
  gradient: string;
  style: string;
  aspectRatio: string;
  quality: string;
  createdAt: string;
  status: "completed" | "processing" | "failed";
}

export interface TemplateItem {
  id: string;
  category: string;
  name: string;
  gradient: string;
  accent: string;
}

export interface GenerateOptions {
  style: string;
  aspectRatio: string;
  quality: string;
  referenceImage?: File | null;
  faceImage?: File | null;
}
