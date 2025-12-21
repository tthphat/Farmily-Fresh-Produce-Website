// product.routes.js
import express from "express";
import { verifyToken } from "../middlewares/auth.middleware.js";
import { allowRoles } from "../middlewares/role.middleware.js";
import { ProductController } from "../controllers/product.controller.js";


console.log('ProductController:', ProductController);
console.log('ProductController.list:', ProductController.list);
console.log('typeof ProductController.list:', typeof ProductController.list);

const router = express.Router();

router.get("/", ProductController.getAll);
router.get("/:id/ratings", ProductController.getRatingsByProduct);
router.get("/:id", ProductController.getById);
router.get("/combos/list", ProductController.getCombos);

// Admin only
router.post("/", verifyToken, allowRoles("Admin"), ProductController.create);
router.put("/:id", verifyToken, allowRoles("Admin"), ProductController.update);
router.delete("/:id", verifyToken, allowRoles("Admin"), ProductController.delete);

export default router;
