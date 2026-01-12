// backend/src/controllers/ai.controller.js
import { AIService } from "../services/ai.service.js";

export const aiController = {
    async suggestRecipe(req, res) {
        try {
            const { productId } = req.body;
            const data = await AIService.getRecipeByProduct(productId);
            res.json(data);
        } catch (error) {
            res.status(500).json({ error: error.message });
        }
    }
};