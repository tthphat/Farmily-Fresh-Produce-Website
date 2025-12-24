// news.routes.js
import express from "express";
import { NewsController } from "../controllers/news.controller.js";
import { verifyToken } from "../middlewares/auth.middleware.js";
import { allowRoles } from "../middlewares/role.middleware.js";
import { upload } from "../middlewares/upload.middleware.js";

const router = express.Router();

router.get("/", NewsController.getAll);
router.get("/latest3"	, NewsController.get3News);
router.get("/:id", NewsController.getById);

router.post("/", verifyToken, allowRoles("Admin"), NewsController.create);
router.post("/upload-image", verifyToken, allowRoles("Admin"), upload.single("file"), NewsController.uploadImage);
router.put("/:id", verifyToken, allowRoles("Admin"), NewsController.update);
router.delete("/:id", verifyToken, allowRoles("Admin"), NewsController.delete);

export default router;
