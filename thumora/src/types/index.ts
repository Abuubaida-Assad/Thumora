export interface AuthUser {
  id: string;
  email: string;
  name: string;
  avatar: string;
  plan: "free" | "starter" | "pro" | "business";
  credits: number;
  isVerified: boolean;
  role: "user" | "admin";
  createdAt: string;
  updatedAt: string;
}

export interface AuthResponse {
  user: AuthUser;
  accessToken: string;
}

export interface ThumbnailResponse {
  id: string;
  title: string;
  prompt: string;
  description: string;
  style: string;
  category: string;
  aspectRatio: string;
  referenceImages: string[];
  generatedImages: string[];
  status: "pending" | "processing" | "completed" | "failed";
  creditsUsed: number;
  generationTime: number;
  favorite: boolean;
  visibility: "private" | "public";
  tags: string[];
  gradient: string;
  provider: string;
  aiModel: string;
  requestId: string;
  completedAt: string | null;
  createdAt: string;
  updatedAt: string;
}

export interface PaginatedResponse<T> {
  success: boolean;
  message: string;
  data: {
    data: T[];
    pagination: {
      page: number;
      limit: number;
      total: number;
      pages: number;
      hasNext: boolean;
      hasPrev: boolean;
    };
  };
}

export interface ApiSuccess<T> {
  success: true;
  message: string;
  data: T;
}

export interface ApiError {
  success: false;
  message: string;
  code?: string;
  errors?: string[];
}

export interface ThumbnailGenerateResponse {
  id: string;
  imageUrl: string;
  provider: string;
  model: string;
  generationTime: string;
}

export interface GeminiGenerateResponse {
  enhancedPrompt: string;
  titleSuggestions: string[];
  textOverlay: string;
  style: string;
  lighting: string;
  composition: string;
  colorPalette: string[];
}

export interface ThumbnailGenerationResult {
  thumbnail: ThumbnailResponse;
}

export interface ThumbnailsListData {
  data: ThumbnailResponse[];
  pagination: {
    page: number;
    limit: number;
    total: number;
    pages: number;
    hasNext: boolean;
    hasPrev: boolean;
  };
}

export interface GenerateOptions {
  style: string;
  aspectRatio: string;
  quality: string;
  referenceImage?: File | null;
  faceImage?: File | null;
}
