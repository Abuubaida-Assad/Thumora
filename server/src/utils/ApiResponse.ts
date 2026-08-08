import type { Response } from "express";
import type { IApiResponse } from "../types/index.js";

export class ApiResponse {
  static success<T>(
    res: Response,
    data: T,
    message = "Success",
    statusCode = 200,
  ): void {
    const response: IApiResponse<T> = {
      success: true,
      message,
      data,
    };
    res.status(statusCode).json(response);
  }

  static error(
    res: Response,
    message: string,
    statusCode = 500,
    errors?: string[],
  ): void {
    const response: IApiResponse = {
      success: false,
      message,
    };
    if (errors) {
      response.errors = errors;
    }
    res.status(statusCode).json(response);
  }
}
