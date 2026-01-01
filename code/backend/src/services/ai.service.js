import { ProductService } from "./product.service.js"; 
import { callAI } from "../utils/ai-provider.js";

export const AIService = {
async getRecipeByProduct(productId) {
    const product = await ProductService.getById(productId);
    const allProducts = await ProductService.getAll();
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