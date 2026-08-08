import type { Request, Response } from "express";
import { asyncHandler } from "../utils/asyncHandler.js";
import { ApiResponse } from "../utils/ApiResponse.js";
import { ApiError } from "../utils/ApiError.js";
import * as thumbnailService from "../services/thumbnail.service.js";
import { AIService } from "../services/ai/AIService.js";
import { FalProvider } from "../services/ai/FalProvider.js";
import type { ThumbnailStatus } from "../types/index.js";

const aiService = new AIService(new FalProvider());

function getParam(req: Request, key: string): string | undefined {
  const val = req.params[key];
  if (Array.isArray(val)) return val[0];
  return val;
}

export const generate = asyncHandler(
  async (req: Request, res: Response): Promise<void> => {
    if (!req.user?.userId) {
      throw new ApiError("Not authenticated", 401);
    }

    const { title, prompt, style, aspectRatio } = req.body as {
      title: string;
      prompt: string;
      style: string;
      aspectRatio?: string;
    };

    if (!prompt || !prompt.trim()) {
      throw new ApiError("Prompt is required", 400);
    }

    if (prompt.length < 10) {
      throw new ApiError("Prompt must be at least 10 characters", 400);
    }

    if (prompt.length > 1000) {
      throw new ApiError("Prompt must be at most 1000 characters", 400);
    }

    const result = await aiService.generateThumbnail(
      {
        prompt: prompt.trim(),
        style: style ?? "Gaming",
        aspectRatio: aspectRatio ?? "16:9",
      },
      req.user.userId,
    );

    const imageUrl = result.images[0]?.url ?? "";

    const thumbnail = await thumbnailService.generateThumbnail(
      req.user.userId,
      {
        title: title ?? prompt.trim().slice(0, 80),
        prompt: prompt.trim(),
        style: style ?? "Gaming",
        aspectRatio: aspectRatio ?? "16:9",
        imageUrl,
        model: result.model,
        provider: result.provider,
        generationTime: result.generationTime,
        requestId: result.requestId,
      },
    );

    ApiResponse.success(res, {
      id: thumbnail.id,
      imageUrl,
      provider: result.provider,
      model: result.model,
      generationTime: `${result.generationTime}ms`,
    }, "Thumbnail generated successfully");
  },
);

export const create = asyncHandler(
  async (req: Request, res: Response): Promise<void> => {
    if (!req.user?.userId) {
      throw new ApiError("Not authenticated", 401);
    }

    const { title, prompt, style, description, category, aspectRatio } =
      req.body as {
        title: string;
        prompt: string;
        style: string;
        description?: string;
        category?: string;
        aspectRatio?: string;
      };

    const data: {
      title: string;
      prompt: string;
      style: string;
      description?: string;
      category?: string;
      aspectRatio?: string;
    } = { title, prompt, style };

    if (description !== undefined) data.description = description;
    if (category !== undefined) data.category = category;
    if (aspectRatio !== undefined) data.aspectRatio = aspectRatio;

    const thumbnail = await thumbnailService.createThumbnail(
      req.user.userId,
      data,
    );

    ApiResponse.success(
      res,
      { thumbnail },
      "Thumbnail generation request created",
      201,
    );
  },
);

export const getAll = asyncHandler(
  async (req: Request, res: Response): Promise<void> => {
    if (!req.user?.userId) {
      throw new ApiError("Not authenticated", 401);
    }

    const q = req.query as Record<string, string | undefined>;

    const query: Record<string, unknown> = {};

    if (q.page) query.page = parseInt(q.page, 10);
    if (q.limit) query.limit = parseInt(q.limit, 10);
    if (q.search) query.search = q.search;
    if (q.style) query.style = q.style;
    if (q.category) query.category = q.category;
    if (q.status) query.status = q.status;
    if (q.visibility) query.visibility = q.visibility;
    if (q.favorite !== undefined) query.favorite = q.favorite === "true";
    if (q.sortBy) query.sortBy = q.sortBy;
    if (q.sortOrder) query.sortOrder = q.sortOrder;
    if (q.startDate) query.startDate = q.startDate;
    if (q.endDate) query.endDate = q.endDate;

    const result = await thumbnailService.getThumbnails(
      req.user.userId,
      query as import("../types/index.js").IThumbnailQuery,
    );

    ApiResponse.success(res, result);
  },
);

export const getById = asyncHandler(
  async (req: Request, res: Response): Promise<void> => {
    if (!req.user?.userId) {
      throw new ApiError("Not authenticated", 401);
    }

    const id = getParam(req, "id");
    if (!id) {
      throw new ApiError("Thumbnail ID is required", 400);
    }

    const thumbnail = await thumbnailService.getThumbnailById(
      req.user.userId,
      id,
    );

    ApiResponse.success(res, { thumbnail });
  },
);

export const update = asyncHandler(
  async (req: Request, res: Response): Promise<void> => {
    if (!req.user?.userId) {
      throw new ApiError("Not authenticated", 401);
    }

    const id = getParam(req, "id");
    if (!id) {
      throw new ApiError("Thumbnail ID is required", 400);
    }

    const body = req.body as {
      title?: string;
      prompt?: string;
      description?: string;
      favorite?: boolean;
      visibility?: "private" | "public";
      tags?: string[];
    };

    const updates: {
      title?: string;
      prompt?: string;
      description?: string;
      favorite?: boolean;
      visibility?: "private" | "public";
      tags?: string[];
    } = {};
    if (body.title !== undefined) updates.title = body.title;
    if (body.prompt !== undefined) updates.prompt = body.prompt;
    if (body.description !== undefined) updates.description = body.description;
    if (body.favorite !== undefined) updates.favorite = body.favorite;
    if (body.visibility !== undefined) updates.visibility = body.visibility;
    if (body.tags !== undefined) updates.tags = body.tags;

    const thumbnail = await thumbnailService.updateThumbnail(
      req.user.userId,
      id,
      updates,
    );

    ApiResponse.success(res, { thumbnail }, "Thumbnail updated successfully");
  },
);

export const remove = asyncHandler(
  async (req: Request, res: Response): Promise<void> => {
    if (!req.user?.userId) {
      throw new ApiError("Not authenticated", 401);
    }

    const id = getParam(req, "id");
    if (!id) {
      throw new ApiError("Thumbnail ID is required", 400);
    }

    await thumbnailService.deleteThumbnail(req.user.userId, id);

    ApiResponse.success(res, null, "Thumbnail deleted successfully");
  },
);

export const toggleFavorite = asyncHandler(
  async (req: Request, res: Response): Promise<void> => {
    if (!req.user?.userId) {
      throw new ApiError("Not authenticated", 401);
    }

    const id = getParam(req, "id");
    if (!id) {
      throw new ApiError("Thumbnail ID is required", 400);
    }

    const thumbnail = await thumbnailService.toggleFavorite(
      req.user.userId,
      id,
    );

    ApiResponse.success(
      res,
      { thumbnail },
      `Thumbnail ${thumbnail.favorite ? "favorited" : "unfavorited"} successfully`,
    );
  },
);

export const updateStatus = asyncHandler(
  async (req: Request, res: Response): Promise<void> => {
    if (!req.user?.userId) {
      throw new ApiError("Not authenticated", 401);
    }

    const id = getParam(req, "id");
    if (!id) {
      throw new ApiError("Thumbnail ID is required", 400);
    }

    const { status } = req.body as { status: ThumbnailStatus };

    const thumbnail = await thumbnailService.updateStatus(
      req.user.userId,
      id,
      status,
    );

    ApiResponse.success(res, { thumbnail }, "Status updated successfully");
  },
);

export const getFavorites = asyncHandler(
  async (req: Request, res: Response): Promise<void> => {
    if (!req.user?.userId) {
      throw new ApiError("Not authenticated", 401);
    }

    const thumbnails = await thumbnailService.getFavorites(req.user.userId);

    ApiResponse.success(res, { thumbnails });
  },
);

export const getHistory = asyncHandler(
  async (req: Request, res: Response): Promise<void> => {
    if (!req.user?.userId) {
      throw new ApiError("Not authenticated", 401);
    }

    const result = await thumbnailService.getThumbnails(
      req.user.userId,
      { sortBy: "createdAt", sortOrder: "desc" },
    );

    ApiResponse.success(res, result);
  },
);

export const getStats = asyncHandler(
  async (req: Request, res: Response): Promise<void> => {
    if (!req.user?.userId) {
      throw new ApiError("Not authenticated", 401);
    }

    const stats = await thumbnailService.getStats(req.user.userId);

    ApiResponse.success(res, { stats });
  },
);
