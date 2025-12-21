import express from "express";
import { verifyToken } from "../middlewares/auth.middleware.js";
import { allowRoles } from "../middlewares/role.middleware.js";
import { UserController } from "../controllers/user.controller.js";

const router = express.Router();

// Tạm để phương thức test
router.get("/", verifyToken, allowRoles("Admin"), (req, res) => {
  res.json({ message: "User Management API active" });
});

// console.log("typeof UserController.changePassword:", typeof UserController.changePassword);

router.post("/change-password", verifyToken, UserController.changePassword);
router.get("/me", verifyToken, UserController.getUserBasicInfo);
router.get("/user", verifyToken, UserController.getUserFullInfo);
router.patch("/user", verifyToken, UserController.updateProfile);
router.get("/favorite", verifyToken, UserController.getFavorites);

export default router;
