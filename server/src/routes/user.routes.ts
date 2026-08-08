import { Router } from "express";
import * as userController from "../controllers/user.controller.js";
import { protect } from "../middleware/auth.js";

const router = Router();

router.get("/profile", protect, userController.getProfile);
router.patch("/profile", protect, userController.updateProfile);
router.get("/usage", protect, userController.getUsage);

export { router as userRoutes };
