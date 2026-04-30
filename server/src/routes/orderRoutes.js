import { Router } from "express";
import { createProductOrder, getMyOrders } from "../controllers/orderController.js";
import { authorize, protect } from "../middleware/authMiddleware.js";
import { validate } from "../middleware/validateMiddleware.js";
import { createOrderValidator } from "../validators/orderValidators.js";

const router = Router();

router.get("/me", protect, getMyOrders);
router.post("/", protect, authorize("buyer"), createOrderValidator, validate, createProductOrder);

export default router;
