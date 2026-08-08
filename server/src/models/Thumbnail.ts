import mongoose from "mongoose";
import type { IThumbnailDocument } from "../types/index.js";

const thumbnailSchema = new mongoose.Schema<IThumbnailDocument>(
  {
    title: {
      type: String,
      required: [true, "Title is required"],
      trim: true,
      maxlength: [200, "Title cannot exceed 200 characters"],
    },
    prompt: {
      type: String,
      required: [true, "Prompt is required"],
      maxlength: [1000, "Prompt cannot exceed 1000 characters"],
    },
    description: {
      type: String,
      default: "",
      maxlength: [500, "Description cannot exceed 500 characters"],
    },
    style: {
      type: String,
      required: [true, "Style is required"],
      enum: [
        "Gaming",
        "Tech",
        "Business",
        "Education",
        "Minimal",
        "Travel",
        "Finance",
        "Cartoon",
        "Podcast",
        "Food",
        "Fitness",
        "Lifestyle",
      ],
    },
    category: {
      type: String,
      default: "",
      trim: true,
    },
    aspectRatio: {
      type: String,
      default: "16:9",
      enum: ["16:9", "1:1", "9:16"],
    },
    referenceImages: {
      type: [String],
      default: [],
    },
    generatedImages: {
      type: [String],
      default: [],
    },
    status: {
      type: String,
      enum: ["pending", "processing", "completed", "failed"],
      default: "pending",
    },
    owner: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
      index: true,
    },
    creditsUsed: {
      type: Number,
      default: 1,
    },
    generationTime: {
      type: Number,
      default: 0,
    },
    favorite: {
      type: Boolean,
      default: false,
    },
    visibility: {
      type: String,
      enum: ["private", "public"],
      default: "private",
    },
    tags: {
      type: [String],
      default: [],
    },
    gradient: {
      type: String,
      default: "",
    },
    provider: {
      type: String,
      default: "Fal.ai",
    },
    aiModel: {
      type: String,
      default: "",
    },
    requestId: {
      type: String,
      default: "",
    },
    completedAt: {
      type: Date,
      default: null,
    },
  },
  {
    timestamps: true,
  },
);

thumbnailSchema.index({ owner: 1, createdAt: -1 });
thumbnailSchema.index({ owner: 1, status: 1 });
thumbnailSchema.index({ owner: 1, favorite: 1 });
thumbnailSchema.index({ owner: 1, style: 1 });
thumbnailSchema.index({ owner: 1, category: 1 });
thumbnailSchema.index({ title: "text", prompt: "text", tags: "text" });

export const Thumbnail = mongoose.model<IThumbnailDocument>(
  "Thumbnail",
  thumbnailSchema,
);
