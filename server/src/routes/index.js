import { Router } from "express";
import authRoutes from "./authRoutes.js";
import cropRoutes from "./cropRoutes.js";
import weatherRoutes from "./weatherRoutes.js";
import mandiRoutes from "./mandiRoutes.js";
import productRoutes from "./productRoutes.js";
import equipmentRoutes from "./equipmentRoutes.js";
import orderRoutes from "./orderRoutes.js";

const router = Router();

router.use("/auth", authRoutes);
router.use("/crops", cropRoutes);
router.use("/weather", weatherRoutes);
router.use("/mandi", mandiRoutes);
router.use("/products", productRoutes);
router.use("/equipment", equipmentRoutes);
router.use("/orders", orderRoutes);

export default router;
