import { Router } from "express";
import {
  createEquipment,
  deleteEquipment,
  getEquipmentList,
  loadEquipment,
  rentEquipment,
  updateEquipment,
} from "../controllers/equipmentController.js";
import { authorize, protect } from "../middleware/authMiddleware.js";
import { ensureOwnership } from "../middleware/ownershipMiddleware.js";
import { validate } from "../middleware/validateMiddleware.js";
import {
  equipmentValidator,
  rentEquipmentValidator,
} from "../validators/equipmentValidators.js";

const router = Router();

router.get("/", protect, getEquipmentList);
router.post("/", protect, authorize("farmer"), equipmentValidator, validate, createEquipment);
router.put(
  "/:id",
  protect,
  authorize("farmer"),
  loadEquipment,
  ensureOwnership("owner"),
  equipmentValidator,
  validate,
  updateEquipment
);
router.delete(
  "/:id",
  protect,
  authorize("farmer"),
  loadEquipment,
  ensureOwnership("owner"),
  deleteEquipment
);
router.post(
  "/:id/rent",
  protect,
  authorize("buyer"),
  loadEquipment,
  rentEquipmentValidator,
  validate,
  rentEquipment
);

export default router;
