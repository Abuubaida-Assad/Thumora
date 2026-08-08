import type { Request, Response, NextFunction } from "express";
import { validationResult } from "express-validator";

export function validate(req: Request, res: Response, next: NextFunction): void {
  const errors = validationResult(req);

  if (!errors.isEmpty()) {
    const response: Record<string, unknown> = {
      success: false,
      message: "Validation failed",
    };
    const errs = errors.array().map((e) => e.msg);
    if (errs.length > 0) {
      response.errors = errs;
    }
    res.status(400).json(response);
    return;
  }

  next();
}
