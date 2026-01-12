import express from "express";
import { verifyToken } from "../middlewares/auth.middleware.js";
import { allowRoles } from "../middlewares/role.middleware.js";
import { ReceiptController } from "../controllers/receipt.controller.js";

const router = express.Router();

router.post("/", verifyToken, allowRoles("User"), ReceiptController.checkout);
router.get("/", verifyToken, allowRoles("User"), ReceiptController.getMyReceipts);
router.patch("/:id/state", verifyToken, allowRoles("User"), ReceiptController.confirmOrderReceived);

// Admin routes
router.get("/admin", verifyToken, allowRoles("Admin"), ReceiptController.getAllReceipts);
router.patch("/admin/:id/state", verifyToken, allowRoles("Admin"), ReceiptController.updateReceiptState);

export default router;
