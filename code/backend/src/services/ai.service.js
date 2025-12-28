// backend/src/services/ai.service.js
import { ProductService } from "./product.service.js"; // File service bạn đã có
import { callAI } from "../utils/ai-provider.js";

export const AIService = {
    async getRecipeByProduct(productId) {
        // Sử dụng service hiện có của bạn để lấy dữ liệu
        const product = await ProductService.getById(productId);
        const allProducts = await ProductService.getAll();
        const storeNames = allProducts.map(p => p.productname);

        const prompt = `
            Bạn là chuyên gia ẩm thực của Farmily. Dựa trên sản phẩm: "${product.productname}".
            Danh sách hàng có sẵn tại shop: [${storeNames.join(', ')}].

            NHIỆM VỤ: Gợi ý 2 món ăn chi tiết từ sản phẩm này.
            ĐỊNH DẠNG TRẢ VỀ: Chỉ trả về mã JSON duy nhất theo cấu trúc sau:
            {
            "recipes": [
                {
                "title": "Tên món ăn",
                "preparation": "Câu tóm tắt chuẩn bị (VD: Chuẩn bị lê, rau húng...)",
                "ingredients": ["nguyên liệu 1", "nguyên liệu 2"],
                "steps": ["Bước 1: ...", "Bước 2: ..."]
                }
            ]
            }
            `;

        return await callAI(prompt);
    }
};