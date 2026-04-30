import { Router } from "express";
import { getWeatherByCity } from "../controllers/weatherController.js";
import { protect } from "../middleware/authMiddleware.js";
import { validate } from "../middleware/validateMiddleware.js";
import { weatherValidator } from "../validators/weatherValidators.js";

const router = Router();

router.get("/", protect, weatherValidator, validate, getWeatherByCity);

export default router;
