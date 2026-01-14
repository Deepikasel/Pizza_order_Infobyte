import express from "express";
import { getAllPizzas, addPizza } from "../controllers/pizzaController.js";
import { protect } from "../middleware/authmiddleware.js";
import { isAdmin } from "../middleware/adminMiddleware.js";

const router = express.Router();

// User: view pizzas
router.get("/", getAllPizzas);

// Admin: add pizza
router.post("/", protect, isAdmin, addPizza);

export default router;
