// backend/src/services/ai.service.js
import { ProductService } from "./product.service.js"; // File service bạn đã có
import { callAI } from "../utils/ai-provider.js";

export const AIService = {
    async getRecipeByProduct(productId) {
        // Sử dụng service hiện có của bạn để lấy dữ liệu
        const product = await ProductService.getById(productId);
        const allProducts = await ProductService.getAll();
        const storeNames = allProducts.map(p => p.productname);

        const prompt = `Từ nguyên liệu "${product.productname}", hãy gợi ý 2 món ăn. 
        Đối chiếu với danh sách shop có sẵn: [${storeNames.join(', ')}].
        Trả về JSON: {"recipes": [{"title": "tên", "ingredients": [{"name": "tên", "inStore": true}], "steps": []}]}`;

        return await callAI(prompt);
    }
};