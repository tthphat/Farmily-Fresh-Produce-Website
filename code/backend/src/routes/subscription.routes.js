import express from "express";
import { verifyToken } from "../middlewares/auth.middleware.js";
import { allowRoles } from "../middlewares/role.middleware.js";
import { SubscriptionController } from "../controllers/subscription.controller.js";

const router = express.Router();

router.post("/", verifyToken, allowRoles("User"), SubscriptionController.create);
router.get("/", verifyToken, allowRoles("User"), SubscriptionController.getMySubscriptions);

export default router;
