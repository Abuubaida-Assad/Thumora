import type { Document, Types } from "mongoose";

export interface IUser {
  _id: Types.ObjectId;
  name: string;
  email: string;
  password: string;
  avatar: string;
  plan: "free" | "starter" | "pro" | "business";
  credits: number;
  isVerified: boolean;
  role: "user" | "admin";
  refreshToken?: string;
  createdAt: Date;
  updatedAt: Date;
}

export interface IUserDocument extends Omit<IUser, "_id">, Document {
  _id: Types.ObjectId;
  comparePassword(candidatePassword: string): Promise<boolean>;
}

export interface IUserResponse {
  id: string;
  name: string;
  email: string;
  avatar: string;
  plan: "free" | "starter" | "pro" | "business";
  credits: number;
  isVerified: boolean;
  role: "user" | "admin";
  createdAt: Date;
  updatedAt: Date;
}

export interface IThumbnail {
  _id: Types.ObjectId;
  title: string;
  prompt: string;
  description: string;
  style: ThumbnailStyle;
  category: string;
  aspectRatio: string;
  referenceImages: string[];
  generatedImages: string[];
  status: ThumbnailStatus;
  owner: Types.ObjectId;
  creditsUsed: number;
  generationTime: number;
  favorite: boolean;
  visibility: "private" | "public";
  tags: string[];
  gradient: string;
  provider: string;
  aiModel: string;
  requestId: string;
  completedAt: Date | null;
  createdAt: Date;
  updatedAt: Date;
}

export type ThumbnailStatus = "pending" | "processing" | "completed" | "failed";

export type ThumbnailStyle =
  | "Gaming"
  | "Tech"
  | "Business"
  | "Education"
  | "Minimal"
  | "Travel"
  | "Finance"
  | "Cartoon"
  | "Podcast"
  | "Food"
  | "Fitness"
  | "Lifestyle";

export interface IThumbnailDocument extends Omit<IThumbnail, "_id">, Document {
  _id: Types.ObjectId;
}

export interface IThumbnailResponse {
  id: string;
  title: string;
  prompt: string;
  description: string;
  style: ThumbnailStyle;
  category: string;
  aspectRatio: string;
  referenceImages: string[];
  generatedImages: string[];
  status: ThumbnailStatus;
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

export interface IThumbnailQuery {
  page?: number | undefined;
  limit?: number | undefined;
  search?: string | undefined;
  style?: ThumbnailStyle | undefined;
  category?: string | undefined;
  status?: ThumbnailStatus | undefined;
  visibility?: "private" | "public" | undefined;
  favorite?: boolean | undefined;
  sortBy?: string | undefined;
  sortOrder?: "asc" | "desc" | undefined;
  startDate?: string | undefined;
  endDate?: string | undefined;
}

export interface IPaginatedResponse<T> {
  data: T[];
  pagination: {
    page: number;
    limit: number;
    total: number;
    pages: number;
    hasNext: boolean;
    hasPrev: boolean;
  };
}

export interface IJwtPayload {
  userId: string;
  iat?: number;
  exp?: number;
}

export interface IApiResponse<T = unknown> {
  success: boolean;
  message: string;
  data?: T;
  errors?: string[];
}

export interface ITokens {
  accessToken: string;
  refreshToken: string;
}
