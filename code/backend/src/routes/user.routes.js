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
router.get("/favorite", verifyToken, UserController.getFavorites);
router.get("/shipping-info", verifyToken, UserController.getUserShippingInfo);
router.post("/shipping-info", verifyToken, UserController.addShippingInfo);
router.delete("/shipping-info/:shippingID", verifyToken, UserController.deleteShippingInfo);
router.patch("/shipping-info/:shippingID", verifyToken, UserController.updateShippingInfo);

export default router;
