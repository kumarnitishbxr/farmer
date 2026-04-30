import { body } from "express-validator";

export const productValidator = [
  body("name").trim().notEmpty().withMessage("Product name is required."),
  body("category").trim().notEmpty().withMessage("Category is required."),
  body("price").isFloat({ min: 0 }).withMessage("Price must be a positive number."),
  body("quantity").isInt({ min: 0 }).withMessage("Quantity must be zero or more."),
  body("unit").optional().trim().notEmpty().withMessage("Unit cannot be empty."),
  body("location").optional().trim(),
];
