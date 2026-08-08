import jwt from "jsonwebtoken";
import { config } from "../config/env.js";
import type { IJwtPayload } from "../types/index.js";

export function generateToken(payload: Omit<IJwtPayload, "iat" | "exp">): string {
  return jwt.sign(payload, config.jwtSecret, {
    expiresIn: config.jwtExpiresIn,
  } as jwt.SignOptions);
}

export function generateRefreshToken(
  payload: Omit<IJwtPayload, "iat" | "exp">,
): string {
  return jwt.sign(payload, config.jwtSecret, {
    expiresIn: config.jwtRefreshExpiresIn,
  } as jwt.SignOptions);
}

export function verifyToken(token: string): IJwtPayload {
  return jwt.verify(token, config.jwtSecret) as IJwtPayload;
}
