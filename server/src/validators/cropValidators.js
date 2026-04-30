import { body } from "express-validator";

export const cropRecommendationValidator = [
  body("soilType").trim().notEmpty().withMessage("Soil type is required."),
  body("location").trim().notEmpty().withMessage("Location is required."),
  body("season").trim().notEmpty().withMessage("Season is required."),
];
