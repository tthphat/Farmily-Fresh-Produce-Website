import express from "express";
import { verifyToken } from "../middlewares/auth.middleware.js";
import { allowRoles } from "../middlewares/role.middleware.js";
import { UserController } from "../controllers/user.controller.js";

const router = express.Router();

// Admin xem tất cả tài khoản
router.get("/", verifyToken, allowRoles("Admin"), UserController.getAllUsers);

// Admin sửa thông tin tài khoản
router.put("/:id", verifyToken, allowRoles("Admin"), UserController.updateUser);

// Customer xem chính họ
router.get("/me", verifyToken, UserController.getMe);

// Customer sửa profile của chính họ
router.put("/me", verifyToken, UserController.updateMe);

export default router;
