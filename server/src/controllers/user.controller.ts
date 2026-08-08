import type { Request, Response } from "express";
import { asyncHandler } from "../utils/asyncHandler.js";
import { ApiResponse } from "../utils/ApiResponse.js";
import { ApiError } from "../utils/ApiError.js";
import { User } from "../models/User.js";

export const getProfile = asyncHandler(
  async (req: Request, res: Response): Promise<void> => {
    if (!req.user?.userId) {
      throw new ApiError("Not authenticated", 401);
    }

    const user = await User.findById(req.user.userId);
    if (!user) {
      throw new ApiError("User not found", 404);
    }

    ApiResponse.success(res, {
      user: {
        id: user._id.toString(),
        name: user.name,
        email: user.email,
        avatar: user.avatar,
        plan: user.plan,
        credits: user.credits,
        createdAt: user.createdAt,
        updatedAt: user.updatedAt,
      },
    });
  },
);

export const updateProfile = asyncHandler(
  async (req: Request, res: Response): Promise<void> => {
    if (!req.user?.userId) {
      throw new ApiError("Not authenticated", 401);
    }

    const { name, avatar } = req.body as { name?: string; avatar?: string };

    const updates: Record<string, string> = {};
    if (name !== undefined) updates.name = name;
    if (avatar !== undefined) updates.avatar = avatar;

    const user = await User.findByIdAndUpdate(req.user.userId, updates, {
      new: true,
      runValidators: true,
    });

    if (!user) {
      throw new ApiError("User not found", 404);
    }

    ApiResponse.success(res, {
      user: {
        id: user._id.toString(),
        name: user.name,
        email: user.email,
        avatar: user.avatar,
        plan: user.plan,
        credits: user.credits,
        createdAt: user.createdAt,
        updatedAt: user.updatedAt,
      },
    }, "Profile updated successfully");
  },
);

export const getUsage = asyncHandler(
  async (req: Request, res: Response): Promise<void> => {
    if (!req.user?.userId) {
      throw new ApiError("Not authenticated", 401);
    }

    const user = await User.findById(req.user.userId);
    if (!user) {
      throw new ApiError("User not found", 404);
    }

    ApiResponse.success(res, {
      usage: {
        plan: user.plan,
        creditsRemaining: user.credits,
        storageUsed: 0,
        storageLimit: 10,
      },
    });
  },
);
