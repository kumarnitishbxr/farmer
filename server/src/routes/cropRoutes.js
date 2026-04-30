import { Router } from "express";
import { recommendCrops } from "../controllers/cropController.js";
import { protect } from "../middleware/authMiddleware.js";
import { validate } from "../middleware/validateMiddleware.js";
import { cropRecommendationValidator } from "../validators/cropValidators.js";

const router = Router();

router.post("/recommend", protect, cropRecommendationValidator, validate, recommendCrops);

export default router;
