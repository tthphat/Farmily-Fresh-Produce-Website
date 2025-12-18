import express from "express";
import { verifyToken } from "../middlewares/auth.middleware.js";
import { allowRoles } from "../middlewares/role.middleware.js";
import { UserController } from "../controllers/user.controller.js";

const router = express.Router();

// Tạm để phương thức test
router.get("/", verifyToken, allowRoles("Admin"), (req, res) => {
  res.json({ message: "User Management API active" });
});

router.post("/change-password", verifyToken, UserController.changePassword);

export default router;
