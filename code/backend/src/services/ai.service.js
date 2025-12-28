// backend/src/services/ai.service.js
import { ProductService } from "./product.service.js"; // File service bạn đã có
import { callAI } from "../utils/ai-provider.js";

export const AIService = {
    // backend/src/services/ai.service.js
async getRecipeByProduct(productId) {
    const product = await ProductService.getById(productId);
    const allProducts = await ProductService.getAll();
    
    // Tạo danh sách thu gọn để AI dễ khớp dữ liệu
    const shopInventory = allProducts.map(p => ({
        id: p.productid,
        name: p.productname
    }));

    const prompt = `
    Dựa trên: "${product.productname}".
    Sản phẩm có trong shop: ${JSON.stringify(shopInventory)}.

    NHIỆM VỤ: Gợi ý 2 món ăn.
    YÊU CẦU JSON:
    {
      "recipes": [
        {
          "title": "Tên món",
          "preparation": "Chuẩn bị...",
          "ingredients": [
            { 
              "name": "Tên nguyên liệu", 
              "linkedProductId": "ID từ danh sách trên nếu khớp, nếu không thì null" 
            }
          ],
          "steps": ["..."]
        }
      ]
    }
    `;
    return await callAI(prompt);
}
};