import { Router } from "express";
import * as thumbnailController from "../controllers/thumbnail.controller.js";
import { protect } from "../middleware/auth.js";
import { validate } from "../middleware/validate.js";
import {
  createThumbnailValidation,
  updateThumbnailValidation,
  updateStatusValidation,
  generateThumbnailValidation,
} from "../validators/thumbnail.validator.js";

const router = Router();

router.use(protect);

router.post("/generate", generateThumbnailValidation, validate, thumbnailController.generate);
router.post("/", createThumbnailValidation, validate, thumbnailController.create);
router.get("/favorites", thumbnailController.getFavorites);
router.get("/history", thumbnailController.getHistory);
router.get("/stats", thumbnailController.getStats);
router.get("/", thumbnailController.getAll);
router.get("/:id", thumbnailController.getById);
router.patch("/:id", updateThumbnailValidation, validate, thumbnailController.update);
router.delete("/:id", thumbnailController.remove);
router.patch("/:id/favorite", thumbnailController.toggleFavorite);
router.patch("/:id/status", updateStatusValidation, validate, thumbnailController.updateStatus);

export { router as thumbnailRoutes };
