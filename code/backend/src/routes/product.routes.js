import express from "express";
import { verifyToken } from "../middlewares/auth.middleware.js";
import { allowRoles } from "../middlewares/role.middleware.js";
import { upload } from "../middlewares/upload.middleware.js";
import { ProductController } from "../controllers/product.controller.js";

const router = express.Router();

// Public routes (Specific routes FIRST)
router.get("/search", ProductController.getAll); // Assuming search uses getAll with params based on code, usually it's /search
router.get("/combos/list", ProductController.getCombos);
router.get("/", ProductController.getAll);

// Dynamic routes usually go last
router.post("/:id/rating", verifyToken, ProductController.rateProduct);
router.get("/:id/ratings", ProductController.getRatingsByProduct);
router.get("/:id", ProductController.getById);

//Home page
router.get("/home/highest-rating", ProductController.getHighestRatedProducts);
router.get("/home/newest", ProductController.getLimitedNewsProducts);

// Admin only
router.post("/combos", verifyToken, allowRoles("Admin"), ProductController.createCombo);
router.post("/upload-image", verifyToken, allowRoles("Admin"), upload.single("file"), ProductController.uploadImage);
router.post("/rating/upload-image", verifyToken, upload.single("file"), ProductController.uploadReviewImage);
router.put("/ratings/:ratingId/state", verifyToken, allowRoles("Admin"), ProductController.toggleRatingState);
router.post("/", verifyToken, allowRoles("Admin"), ProductController.create);
router.put("/:id", verifyToken, allowRoles("Admin"), ProductController.update);
router.delete("/:id", verifyToken, allowRoles("Admin"), ProductController.delete);

export default router;
