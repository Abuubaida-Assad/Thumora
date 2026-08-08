import mongoose from "mongoose";
import { Thumbnail } from "../models/Thumbnail.js";
import { ApiError } from "../utils/ApiError.js";
import { buildPagination } from "../utils/pagination.js";
import type {
  IThumbnailResponse,
  IThumbnailQuery,
  IPaginatedResponse,
  ThumbnailStatus,
  ThumbnailStyle,
} from "../types/index.js";

function formatThumbnail(
  t: InstanceType<typeof Thumbnail>,
): IThumbnailResponse {
  return {
    id: t._id.toString(),
    title: t.title,
    prompt: t.prompt,
    description: t.description,
    style: t.style as ThumbnailStyle,
    category: t.category,
    aspectRatio: t.aspectRatio,
    referenceImages: t.referenceImages,
    generatedImages: t.generatedImages,
    status: t.status,
    creditsUsed: t.creditsUsed,
    generationTime: t.generationTime,
    favorite: t.favorite,
    visibility: t.visibility,
    tags: t.tags,
    gradient: t.gradient,
    provider: t.provider ?? "Fal.ai",
    aiModel: t.aiModel ?? "",
    requestId: t.requestId ?? "",
    completedAt: t.completedAt?.toISOString() ?? null,
    createdAt: t.createdAt.toISOString(),
    updatedAt: t.updatedAt.toISOString(),
  };
}

export async function generateThumbnail(
  userId: string,
  data: {
    title: string;
    prompt: string;
    style: string;
    aspectRatio?: string;
    imageUrl: string;
    model: string;
    provider: string;
    generationTime: number;
    requestId: string;
  },
): Promise<IThumbnailResponse> {
  const doc: Record<string, unknown> = {
    title: data.title,
    prompt: data.prompt,
    style: data.style,
    aspectRatio: data.aspectRatio ?? "16:9",
    owner: userId,
    status: "completed",
    generatedImages: [data.imageUrl],
    provider: data.provider,
    aiModel: data.model,
    requestId: data.requestId,
    generationTime: data.generationTime,
    completedAt: new Date(),
    category: data.style,
  };

  const thumbnail = await Thumbnail.create(doc);

  return formatThumbnail(thumbnail);
}

export async function createThumbnail(
  userId: string,
  data: {
    title: string;
    prompt: string;
    style: string;
    description?: string;
    category?: string;
    aspectRatio?: string;
  },
): Promise<IThumbnailResponse> {
  const doc: Record<string, unknown> = {
    title: data.title,
    prompt: data.prompt,
    style: data.style,
    owner: userId,
    status: "pending",
    category: data.category ?? data.style,
  };
  if (data.description) doc.description = data.description;
  if (data.aspectRatio) doc.aspectRatio = data.aspectRatio;

  const thumbnail = await Thumbnail.create(doc);

  return formatThumbnail(thumbnail);
}

export async function getThumbnails(
  userId: string,
  query: IThumbnailQuery,
): Promise<IPaginatedResponse<IThumbnailResponse>> {
  const page = Math.max(1, query.page ?? 1);
  const limit = Math.min(50, Math.max(1, query.limit ?? 12));
  const skip = (page - 1) * limit;

  const filter: Record<string, unknown> = { owner: userId };

  if (query.status) filter["status"] = query.status;
  if (query.style) filter["style"] = query.style;
  if (query.category) filter["category"] = query.category;
  if (query.visibility) filter["visibility"] = query.visibility;
  if (query.favorite !== undefined) filter["favorite"] = query.favorite;

  if (query.search) {
    filter["$or"] = [
      { title: { $regex: query.search, $options: "i" } },
      { prompt: { $regex: query.search, $options: "i" } },
      { tags: { $regex: query.search, $options: "i" } },
    ];
  }

  if (query.startDate || query.endDate) {
    filter["createdAt"] = {};
    if (query.startDate) {
      (filter["createdAt"] as Record<string, unknown>)["$gte"] = new Date(query.startDate);
    }
    if (query.endDate) {
      (filter["createdAt"] as Record<string, unknown>)["$lte"] = new Date(query.endDate);
    }
  }

  const sortField = query.sortBy ?? "createdAt";
  const sortOrder = query.sortOrder === "asc" ? 1 : -1;

  const [thumbnails, total] = await Promise.all([
    Thumbnail.find(filter).sort({ [sortField]: sortOrder }).skip(skip).limit(limit),
    Thumbnail.countDocuments(filter),
  ]);

  return {
    data: thumbnails.map(formatThumbnail),
    pagination: buildPagination({ page, limit, total }),
  };
}

export async function getThumbnailById(
  userId: string,
  thumbnailId: string,
): Promise<IThumbnailResponse> {
  if (!mongoose.Types.ObjectId.isValid(thumbnailId)) {
    throw new ApiError("Invalid thumbnail ID", 400);
  }

  const thumbnail = await Thumbnail.findOne({
    _id: thumbnailId,
    owner: userId,
  });

  if (!thumbnail) {
    throw new ApiError("Thumbnail not found", 404);
  }

  return formatThumbnail(thumbnail);
}

export async function updateThumbnail(
  userId: string,
  thumbnailId: string,
  data: {
    title?: string;
    prompt?: string;
    description?: string;
    favorite?: boolean;
    visibility?: "private" | "public";
    tags?: string[];
  },
): Promise<IThumbnailResponse> {
  if (!mongoose.Types.ObjectId.isValid(thumbnailId)) {
    throw new ApiError("Invalid thumbnail ID", 400);
  }

  const updates: Record<string, unknown> = {};
  if (data.title !== undefined) updates.title = data.title;
  if (data.prompt !== undefined) updates.prompt = data.prompt;
  if (data.description !== undefined) updates.description = data.description;
  if (data.favorite !== undefined) updates.favorite = data.favorite;
  if (data.visibility !== undefined) updates.visibility = data.visibility;
  if (data.tags !== undefined) updates.tags = data.tags;

  const thumbnail = await Thumbnail.findOneAndUpdate(
    { _id: thumbnailId, owner: userId },
    updates,
    { new: true, runValidators: true },
  );

  if (!thumbnail) {
    throw new ApiError("Thumbnail not found", 404);
  }

  return formatThumbnail(thumbnail);
}

export async function deleteThumbnail(
  userId: string,
  thumbnailId: string,
): Promise<void> {
  if (!mongoose.Types.ObjectId.isValid(thumbnailId)) {
    throw new ApiError("Invalid thumbnail ID", 400);
  }

  const thumbnail = await Thumbnail.findOneAndDelete({
    _id: thumbnailId,
    owner: userId,
  });

  if (!thumbnail) {
    throw new ApiError("Thumbnail not found", 404);
  }
}

export async function toggleFavorite(
  userId: string,
  thumbnailId: string,
): Promise<IThumbnailResponse> {
  if (!mongoose.Types.ObjectId.isValid(thumbnailId)) {
    throw new ApiError("Invalid thumbnail ID", 400);
  }

  const thumbnail = await Thumbnail.findOne({
    _id: thumbnailId,
    owner: userId,
  });

  if (!thumbnail) {
    throw new ApiError("Thumbnail not found", 404);
  }

  thumbnail.favorite = !thumbnail.favorite;
  await thumbnail.save();

  return formatThumbnail(thumbnail);
}

export async function updateStatus(
  userId: string,
  thumbnailId: string,
  status: ThumbnailStatus,
): Promise<IThumbnailResponse> {
  if (!mongoose.Types.ObjectId.isValid(thumbnailId)) {
    throw new ApiError("Invalid thumbnail ID", 400);
  }

  const thumbnail = await Thumbnail.findOneAndUpdate(
    { _id: thumbnailId, owner: userId },
    { status },
    { new: true },
  );

  if (!thumbnail) {
    throw new ApiError("Thumbnail not found", 404);
  }

  return formatThumbnail(thumbnail);
}

export async function getFavorites(
  userId: string,
): Promise<IThumbnailResponse[]> {
  const thumbnails = await Thumbnail.find({
    owner: userId,
    favorite: true,
  }).sort({ updatedAt: -1 });

  return thumbnails.map(formatThumbnail);
}

export async function getStats(userId: string): Promise<{
  total: number;
  favorites: number;
  completed: number;
  processing: number;
  pending: number;
  failed: number;
  creditsUsed: number;
}> {
  const [total, favorites, completed, processing, pending, failed, creditsAgg] =
    await Promise.all([
      Thumbnail.countDocuments({ owner: userId }),
      Thumbnail.countDocuments({ owner: userId, favorite: true }),
      Thumbnail.countDocuments({ owner: userId, status: "completed" }),
      Thumbnail.countDocuments({ owner: userId, status: "processing" }),
      Thumbnail.countDocuments({ owner: userId, status: "pending" }),
      Thumbnail.countDocuments({ owner: userId, status: "failed" }),
      Thumbnail.aggregate([
        { $match: { owner: new mongoose.Types.ObjectId(userId) } },
        { $group: { _id: null, total: { $sum: "$creditsUsed" } } },
      ]),
    ]);

  return {
    total,
    favorites,
    completed,
    processing,
    pending,
    failed,
    creditsUsed: creditsAgg[0]?.total ?? 0,
  };
}
