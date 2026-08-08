import type { Request, Response } from "express";
import { asyncHandler } from "../utils/asyncHandler.js";
import { ApiResponse } from "../utils/ApiResponse.js";
import { ApiError } from "../utils/ApiError.js";
import * as authService from "../services/auth.service.js";
import { config } from "../config/env.js";

const REFRESH_COOKIE = "refreshToken";

function setRefreshCookie(res: Response, token: string): void {
  res.cookie(REFRESH_COOKIE, token, {
    httpOnly: true,
    secure: config.isProduction,
    sameSite: config.isProduction ? "strict" : "lax",
    maxAge: 7 * 24 * 60 * 60 * 1000, // 7 days
    path: "/api/v1/auth",
  });
}

export const signup = asyncHandler(
  async (req: Request, res: Response): Promise<void> => {
    const { name, email, password } = req.body as {
      name: string;
      email: string;
      password: string;
    };

    const { user, tokens } = await authService.registerUser(
      name,
      email,
      password,
    );

    setRefreshCookie(res, tokens.refreshToken);

    ApiResponse.success(res, { user, accessToken: tokens.accessToken }, "User registered successfully", 201);
  },
);

export const login = asyncHandler(
  async (req: Request, res: Response): Promise<void> => {
    const { email, password } = req.body as {
      email: string;
      password: string;
    };

    const { user, tokens } = await authService.loginUser(email, password);

    setRefreshCookie(res, tokens.refreshToken);

    ApiResponse.success(res, { user, accessToken: tokens.accessToken }, "Logged in successfully");
  },
);

export const logout = asyncHandler(
  async (req: Request, res: Response): Promise<void> => {
    if (req.user?.userId) {
      await authService.logoutUser(req.user.userId);
    }

    res.clearCookie(REFRESH_COOKIE, {
      httpOnly: true,
      secure: config.isProduction,
      sameSite: config.isProduction ? "strict" : "lax",
      path: "/api/v1/auth",
    });

    ApiResponse.success(res, null, "Logged out successfully");
  },
);

export const getMe = asyncHandler(
  async (req: Request, res: Response): Promise<void> => {
    if (!req.user?.userId) {
      throw new ApiError("Not authenticated", 401);
    }

    const user = await authService.getCurrentUser(req.user.userId);
    ApiResponse.success(res, { user });
  },
);

export const refreshToken = asyncHandler(
  async (req: Request, res: Response): Promise<void> => {
    const token = (req.cookies as Record<string, string | undefined>)[REFRESH_COOKIE];
    if (!token) {
      throw new ApiError("No refresh token provided", 401);
    }

    const { user, tokens } = await authService.refreshAccessToken(token);

    setRefreshCookie(res, tokens.refreshToken);

    ApiResponse.success(res, { user, accessToken: tokens.accessToken }, "Token refreshed");
  },
);

export const forgotPassword = asyncHandler(
  async (_req: Request, res: Response): Promise<void> => {
    ApiResponse.success(res, null, "Password reset email would be sent. Feature coming soon.");
  },
);

export const resetPassword = asyncHandler(
  async (_req: Request, res: Response): Promise<void> => {
    ApiResponse.success(res, null, "Password would be reset. Feature coming soon.");
  },
);
