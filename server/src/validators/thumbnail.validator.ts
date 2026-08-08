import { body } from "express-validator";

export const generateThumbnailValidation = [
  body("prompt")
    .trim()
    .notEmpty()
    .withMessage("Prompt is required")
    .isLength({ min: 10, max: 1000 })
    .withMessage("Prompt must be between 10 and 1000 characters"),
  body("title")
    .optional()
    .trim()
    .isLength({ max: 200 })
    .withMessage("Title cannot exceed 200 characters"),
  body("style")
    .optional()
    .trim()
    .isIn([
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
    ])
    .withMessage("Invalid style"),
  body("aspectRatio")
    .optional()
    .isIn(["16:9", "1:1", "9:16", "4:3"])
    .withMessage("Aspect ratio must be 16:9, 1:1, 9:16, or 4:3"),
];

export const createThumbnailValidation = [
  body("title")
    .trim()
    .notEmpty()
    .withMessage("Title is required")
    .isLength({ max: 200 })
    .withMessage("Title cannot exceed 200 characters"),
  body("prompt")
    .trim()
    .notEmpty()
    .withMessage("Prompt is required")
    .isLength({ max: 1000 })
    .withMessage("Prompt cannot exceed 1000 characters"),
  body("style")
    .trim()
    .notEmpty()
    .withMessage("Style is required")
    .isIn([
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
    ])
    .withMessage("Invalid style"),
  body("description")
    .optional()
    .trim()
    .isLength({ max: 500 })
    .withMessage("Description cannot exceed 500 characters"),
  body("category").optional().trim(),
  body("aspectRatio")
    .optional()
    .isIn(["16:9", "1:1", "9:16"])
    .withMessage("Aspect ratio must be 16:9, 1:1, or 9:16"),
];

export const updateThumbnailValidation = [
  body("title")
    .optional()
    .trim()
    .notEmpty()
    .withMessage("Title cannot be empty")
    .isLength({ max: 200 })
    .withMessage("Title cannot exceed 200 characters"),
  body("prompt")
    .optional()
    .trim()
    .notEmpty()
    .withMessage("Prompt cannot be empty")
    .isLength({ max: 1000 })
    .withMessage("Prompt cannot exceed 1000 characters"),
  body("description")
    .optional()
    .trim()
    .isLength({ max: 500 })
    .withMessage("Description cannot exceed 500 characters"),
  body("visibility")
    .optional()
    .isIn(["private", "public"])
    .withMessage("Visibility must be private or public"),
  body("favorite").optional().isBoolean().withMessage("Favorite must be a boolean"),
  body("tags").optional().isArray().withMessage("Tags must be an array"),
];

export const updateStatusValidation = [
  body("status")
    .trim()
    .notEmpty()
    .withMessage("Status is required")
    .isIn(["pending", "processing", "completed", "failed"])
    .withMessage("Status must be pending, processing, completed, or failed"),
];
