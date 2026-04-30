import { body } from "express-validator";

export const equipmentValidator = [
  body("name").trim().notEmpty().withMessage("Equipment name is required."),
  body("type").trim().notEmpty().withMessage("Equipment type is required."),
  body("rentalPricePerDay")
    .isFloat({ min: 0 })
    .withMessage("Rental price per day must be a positive number."),
  body("location").trim().notEmpty().withMessage("Location is required."),
];

export const rentEquipmentValidator = [
  body("rentalDays")
    .isInt({ min: 1 })
    .withMessage("Rental days must be at least 1."),
];
