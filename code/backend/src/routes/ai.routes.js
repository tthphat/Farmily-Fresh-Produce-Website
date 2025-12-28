// backend/src/routes/ai.routes.js
import { Router } from "express";
import { aiController } from "../controllers/ai.controller.js";
const router = Router();

router.post("/generate-recipe", aiController.suggestRecipe);
export default router;