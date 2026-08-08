import { User } from "../models/User.js";
import { ApiError } from "../utils/ApiError.js";
import { generateToken, generateRefreshToken, verifyToken } from "../utils/jwt.js";
import type { IUserResponse, ITokens } from "../types/index.js";

function formatUser(user: InstanceType<typeof User>): IUserResponse {
  return {
    id: user._id.toString(),
    name: user.name,
    email: user.email,
    avatar: user.avatar,
    plan: user.plan,
    credits: user.credits,
    isVerified: user.isVerified,
    role: user.role,
    createdAt: user.createdAt,
    updatedAt: user.updatedAt,
  };
}

export async function registerUser(
  name: string,
  email: string,
  password: string,
): Promise<{ user: IUserResponse; tokens: ITokens }> {
  const existingUser = await User.findOne({ email });
  if (existingUser) {
    throw new ApiError("User already exists with this email", 409);
  }

  const user = await User.create({ name, email, password });

  const accessToken = generateToken({ userId: user._id.toString() });
  const refreshToken = generateRefreshToken({ userId: user._id.toString() });

  user.refreshToken = refreshToken;
  await user.save({ validateBeforeSave: false });

  return {
    user: formatUser(user),
    tokens: { accessToken, refreshToken },
  };
}

export async function loginUser(
  email: string,
  password: string,
): Promise<{ user: IUserResponse; tokens: ITokens }> {
  const user = await User.findOne({ email }).select("+password");
  if (!user) {
    throw new ApiError("Invalid email or password", 401);
  }

  const isMatch = await user.comparePassword(password);
  if (!isMatch) {
    throw new ApiError("Invalid email or password", 401);
  }

  const accessToken = generateToken({ userId: user._id.toString() });
  const refreshToken = generateRefreshToken({ userId: user._id.toString() });

  user.refreshToken = refreshToken;
  await user.save({ validateBeforeSave: false });

  return {
    user: formatUser(user),
    tokens: { accessToken, refreshToken },
  };
}

export async function refreshAccessToken(
  token: string,
): Promise<{ user: IUserResponse; tokens: ITokens }> {
  const decoded = verifyToken(token);

  const user = await User.findById(decoded.userId).select("+refreshToken");
  if (!user || !user.refreshToken) {
    throw new ApiError("Invalid refresh token", 401);
  }

  if (user.refreshToken !== token) {
    throw new ApiError("Refresh token reused or invalid", 401);
  }

  const accessToken = generateToken({ userId: user._id.toString() });
  const refreshToken = generateRefreshToken({ userId: user._id.toString() });

  user.refreshToken = refreshToken;
  await user.save({ validateBeforeSave: false });

  return {
    user: formatUser(user),
    tokens: { accessToken, refreshToken },
  };
}

export async function getCurrentUser(
  userId: string,
): Promise<IUserResponse> {
  const user = await User.findById(userId);
  if (!user) {
    throw new ApiError("User not found", 404);
  }
  return formatUser(user);
}

export async function logoutUser(userId: string): Promise<void> {
  await User.findByIdAndUpdate(userId, {
    $unset: { refreshToken: "" },
  });
}
