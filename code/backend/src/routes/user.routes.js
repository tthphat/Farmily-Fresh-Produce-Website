// routes/user.routes.js

import express from "express";
import { verifyToken } from "../middlewares/auth.middleware.js";
import { allowRoles } from "../middlewares/role.middleware.js";
import { UserController } from "../controllers/user.controller.js";

const router = express.Router();

// Lấy danh sách user (Admin only)
router.get("/", verifyToken, allowRoles("Admin"), UserController.getAllUsers);
router.put("/update-status/:id", verifyToken, allowRoles("Admin"), UserController.updateUserStatus);

// console.log("typeof UserController.changePassword:", typeof UserController.changePassword);

router.post("/change-password", verifyToken, UserController.changePassword);
router.get("/me", verifyToken, UserController.getUserBasicInfo);
router.get("/user", verifyToken, UserController.getUserFullInfo);
router.patch("/user", verifyToken, UserController.updateProfile);

// Favorite products
router.get("/favorite", verifyToken, UserController.getFavorites);
router.post("/favorite", verifyToken, UserController.addFavorite);
router.delete("/favorite/:productId", verifyToken, UserController.removeFavorite);

// Contacts
router.get("/contacts", verifyToken, UserController.getUserContacts);

export default router;
