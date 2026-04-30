import { Router } from "express";
import { getMandiPrices } from "../controllers/mandiController.js";
import { protect } from "../middleware/authMiddleware.js";

const router = Router();

router.get("/prices", protect, getMandiPrices);

export default router;
