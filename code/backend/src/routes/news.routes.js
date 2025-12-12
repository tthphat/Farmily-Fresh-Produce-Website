import express from "express";
import { verifyToken } from "../middlewares/auth.middleware.js";
import { allowRoles } from "../middlewares/role.middleware.js";
import { NewsController } from "../controllers/news.controller.js";

const router = express.Router();

// Public
router.get("/", NewsController.getAll);

// Admin
router.post("/", verifyToken, allowRoles("Admin"), NewsController.create);
router.delete("/:id", verifyToken, allowRoles("Admin"), NewsController.delete);

export default router;
