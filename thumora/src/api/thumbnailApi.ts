import api from "../utils/api";
import type {
  AuthUser,
  AuthResponse,
  ApiSuccess,
  ThumbnailResponse,
  ThumbnailsListData,
  ThumbnailGenerationResult,
  ThumbnailGenerateResponse,
} from "../types";

export async function register(name: string, email: string, password: string) {
  const { data } = await api.post<ApiSuccess<AuthResponse>>("/auth/register", {
    name,
    email,
    password,
  });
  return data.data;
}

export async function generateThumbnail(params: {
  prompt: string;
  title?: string;
  style?: string;
  aspectRatio?: string;
}) {
  const { data } = await api.post<ApiSuccess<ThumbnailGenerateResponse>>(
    "/thumbnails/generate",
    params,
  );
  return data.data;
}

export async function login(email: string, password: string) {
  const { data } = await api.post<ApiSuccess<AuthResponse>>("/auth/login", {
    email,
    password,
  });
  return data.data;
}

export async function getMe() {
  const { data } = await api.get<ApiSuccess<{ user: AuthUser }>>("/auth/me");
  return data.data.user;
}

export async function logout() {
  const { data } = await api.post("/auth/logout");
  return data;
}

export async function createThumbnail(params: {
  title: string;
  prompt: string;
  style: string;
  description?: string;
  category?: string;
  aspectRatio?: string;
}) {
  const { data } = await api.post<ApiSuccess<ThumbnailGenerationResult>>(
    "/thumbnails",
    params,
  );
  return data.data.thumbnail;
}

export async function getThumbnails(params?: Record<string, string>) {
  const { data } = await api.get<ApiSuccess<ThumbnailsListData>>("/thumbnails", {
    params,
  });
  return data.data;
}

export async function getThumbnailById(id: string) {
  const { data } = await api.get<ApiSuccess<{ thumbnail: ThumbnailResponse }>>(
    `/thumbnails/${id}`,
  );
  return data.data.thumbnail;
}

export async function updateThumbnail(
  id: string,
  updates: Partial<{
    title: string;
    prompt: string;
    description: string;
    favorite: boolean;
    visibility: "private" | "public";
    tags: string[];
  }>,
) {
  const { data } = await api.patch<ApiSuccess<{ thumbnail: ThumbnailResponse }>>(
    `/thumbnails/${id}`,
    updates,
  );
  return data.data.thumbnail;
}

export async function toggleFavorite(id: string) {
  const { data } = await api.patch<ApiSuccess<{ thumbnail: ThumbnailResponse }>>(
    `/thumbnails/${id}/favorite`,
  );
  return data.data.thumbnail;
}

export async function updateThumbnailStatus(
  id: string,
  status: "pending" | "processing" | "completed" | "failed",
) {
  const { data } = await api.patch<ApiSuccess<{ thumbnail: ThumbnailResponse }>>(
    `/thumbnails/${id}/status`,
    { status },
  );
  return data.data.thumbnail;
}

export async function deleteThumbnail(id: string) {
  const { data } = await api.delete(`/thumbnails/${id}`);
  return data;
}

export async function getFavorites() {
  const { data } = await api.get<
    ApiSuccess<{ thumbnails: ThumbnailResponse[] }>
  >("/thumbnails/favorites");
  return data.data.thumbnails;
}

export async function getHistory() {
  const { data } = await api.get<ApiSuccess<ThumbnailsListData>>(
    "/thumbnails/history",
  );
  return data.data;
}

export async function getStats() {
  const { data } = await api.get<
    ApiSuccess<{
      stats: {
        total: number;
        favorites: number;
        completed: number;
        processing: number;
        pending: number;
        failed: number;
        creditsUsed: number;
      };
    }>
  >("/thumbnails/stats");
  return data.data.stats;
}
