import type { Request, Response, NextFunction } from "express";
import mongoose from "mongoose";
import { ApiError } from "../utils/ApiError.js";

export function notFound(_req: Request, _res: Response, next: NextFunction): void {
  next(new ApiError(`Route not found`, 404));
}

export function globalErrorHandler(
  err: Error,
  _req: Request,
  res: Response,
  _next: NextFunction,
): void {
  let statusCode = 500;
  let message = "Internal Server Error";
  let code: string | undefined = undefined;
  let errors: string[] | undefined = undefined;

  if (err instanceof ApiError) {
    statusCode = err.statusCode;
    message = err.message;
    code = err.code;
  } else if (err instanceof mongoose.Error.ValidationError) {
    statusCode = 400;
    message = "Validation Error";
    errors = Object.values(err.errors).map((e) => e.message);
  } else if (err instanceof mongoose.Error.CastError) {
    statusCode = 400;
    message = `Invalid ${err.path}: ${err.value}`;
    errors = [message];
  } else if (
    "code" in err &&
    (err as Record<string, unknown>).code === 11000
  ) {
    statusCode = 409;
    message = "Duplicate field value. Resource already exists.";
    errors = [message];
  } else if (err.name === "JsonWebTokenError") {
    statusCode = 401;
    message = "Invalid token. Please log in again.";
    errors = [message];
  } else if (err.name === "TokenExpiredError") {
    statusCode = 401;
    message = "Token expired. Please log in again.";
    errors = [message];
  }

  const body: Record<string, unknown> = {
    success: false,
    message,
  };
  if (code) {
    body.code = code;
  }
  if (errors) {
    body.errors = errors;
  }

  res.status(statusCode).json(body);
}
