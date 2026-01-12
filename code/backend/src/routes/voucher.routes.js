import express from "express";
import { VoucherController } from "../controllers/voucher.controller.js";
import { verifyToken } from "../middlewares/auth.middleware.js";
import { allowRoles } from "../middlewares/role.middleware.js";

const router = express.Router();

// Allow authenticated users to fetch vouchers. 
// Can be stricter if needed, but usually users view vouchers.
// POST method because we are sending a list of items in the body.
router.post("/available", verifyToken, VoucherController.getAvailableVouchers);
router.get("/", verifyToken, VoucherController.getAllVouchers);

export default router;
