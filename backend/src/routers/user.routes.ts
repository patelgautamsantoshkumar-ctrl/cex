import { Router } from "express";
import {authMiddleware} from "../middleware/auth.middleware";
import {getUserProfile} from "../controllers/user.controllers";

const router = Router();
router.get("/me",authMiddleware,getUserProfile);
router.patch("/me",authMiddleware);

export default router;