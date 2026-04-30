import { Router } from "express";
import {
  createProduct,
  deleteProduct,
  getProductById,
  getProducts,
  loadProduct,
  updateProduct,
} from "../controllers/productController.js";
import { authorize, protect } from "../middleware/authMiddleware.js";
import { ensureOwnership } from "../middleware/ownershipMiddleware.js";
import { validate } from "../middleware/validateMiddleware.js";
import { productValidator } from "../validators/productValidators.js";

const router = Router();

router.get("/", protect, getProducts);
router.get("/:id", protect, getProductById);
router.post("/", protect, authorize("farmer"), productValidator, validate, createProduct);
router.put(
  "/:id",
  protect,
  authorize("farmer"),
  loadProduct,
  ensureOwnership("seller"),
  productValidator,
  validate,
  updateProduct
);
router.delete(
  "/:id",
  protect,
  authorize("farmer"),
  loadProduct,
  ensureOwnership("seller"),
  deleteProduct
);

export default router;
