export class ApiError extends Error {
  public readonly statusCode: number;
  public readonly isOperational: boolean;
  public readonly code?: string;

  constructor(message: string, statusCode: number, code?: string) {
    super(message);
    this.statusCode = statusCode;
    this.isOperational = true;
    if (code) {
      this.code = code;
      Object.defineProperty(this, "code", { value: code, enumerable: true });
    }
    Object.defineProperty(this, "statusCode", {
      value: statusCode,
      enumerable: true,
    });
    Error.captureStackTrace(this, this.constructor);
  }
}
