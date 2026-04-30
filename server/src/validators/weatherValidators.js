import { query } from "express-validator";

export const weatherValidator = [
  query("city").trim().notEmpty().withMessage("City query parameter is required."),
];
