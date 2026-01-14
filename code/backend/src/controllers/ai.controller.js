// backend/src/controllers/ai.controller.js
import { AIService } from "../services/ai.service.js";

export const aiController = {
    async suggestRecipe(req, res) {
        try {
            const { productId } = req.body;
            const data = await AIService.getRecipeByProduct(productId);
            res.json(data);
        } catch (error) {
            console.error("AI Controller Error:", error);
            // Check for overload or service unavailable signals
            if (error.message.includes("503") || error.message.includes("Overloaded") || error.message.includes("Busy")) {
                return res.status(503).json({
                    error: "Service Unavailable",
                    message: "Hệ thống AI đang bận, vui lòng thử lại sau giây lát."
                });
            }
            res.status(500).json({ error: "Internal Server Error", message: error.message });
        }
    }
};