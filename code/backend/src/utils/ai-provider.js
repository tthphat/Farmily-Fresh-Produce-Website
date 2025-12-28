// backend/src/utils/ai-provider.js
import { GoogleGenerativeAI } from "@google/generative-ai";

const genAI = new GoogleGenerativeAI(process.env.GEMINI_API_KEY);

export const callAI = async (prompt) => {
    const model = genAI.getGenerativeModel({ model: "gemini-pro" });
    const result = await model.generateContent(prompt);
    const response = await result.response;
    const text = response.text();
    // Làm sạch chuỗi để đảm bảo parse JSON thành công
    return JSON.parse(text.replace(/```json|```/g, ""));
};