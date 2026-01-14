import express from "express";
import { updateOrderStatus } from "../controllers/adminController.js";
import { protect } from "../middleware/authmiddleware.js";
import { isAdmin } from "../middleware/adminMiddleware.js";

const router = express.Router();

router.put("/order/:id", protect, isAdmin, updateOrderStatus);

export default router;
