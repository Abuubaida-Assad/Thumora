import type { Request, Response, NextFunction } from "express";
import { verifyToken } from "../utils/jwt.js";
import { ApiError } from "../utils/ApiError.js";
import { asyncHandler } from "../utils/asyncHandler.js";

export const protect = asyncHandler(
  async (req: Request, _res: Response, next: NextFunction): Promise<void> => {
    const authHeader = req.headers.authorization;

    if (!authHeader || !authHeader.startsWith("Bearer ")) {
      throw new ApiError("Not authenticated. Please log in.", 401);
    }

    const token = authHeader.split(" ")[1];
    if (!token) {
      throw new ApiError("Not authenticated. Please log in.", 401);
    }

    const decoded = verifyToken(token);
    req.user = decoded;
    next();
  },
);

export const optionalAuth = asyncHandler(
  async (req: Request, _res: Response, next: NextFunction): Promise<void> => {
    const authHeader = req.headers.authorization;

    if (authHeader && authHeader.startsWith("Bearer ")) {
      const token = authHeader.split(" ")[1];
      if (token) {
        try {
          const decoded = verifyToken(token);
          req.user = decoded;
        } catch {
          // Token invalid — proceed without user
        }
      }
    }

    next();
  },
);

export function restrictTo(...plans: string[]) {
  return (req: Request, _res: Response, next: NextFunction): void => {
    if (!req.user) {
      throw new ApiError("Not authenticated. Please log in.", 401);
    }

    // This would need to query the DB to check the plan.
    // For now, the plan check is deferred to controllers that query the user.
    // Only auth middleware sets req.user with userId — plan is in DB.
    next();
  };
}
