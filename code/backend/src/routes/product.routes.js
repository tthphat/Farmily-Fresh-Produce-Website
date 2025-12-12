import express from "express";
import { verifyToken } from "../middlewares/auth.middleware.js";
import { allowRoles } from "../middlewares/role.middleware.js";
import { ProductController } from "../controllers/product.controller.js";

const router = express.Router();

router.get("/", ProductController.getAll);
router.get("/:id", ProductController.getById);

// Admin only
router.post("/", verifyToken, allowRoles("Admin"), ProductController.create);
router.put("/:id", verifyToken, allowRoles("Admin"), ProductController.update);
router.delete("/:id", verifyToken, allowRoles("Admin"), ProductController.delete);

export default router;
