import 'dotenv/config';

export const callAI = async (prompt) => {

    // throw new Error("Simulated 503 Overloaded"); 

    const API_KEY = process.env.GEMINI_API_KEY;
    
    const MODEL_ID = "gemini-2.5-flash"; 
    const URL = `https://generativelanguage.googleapis.com/v1/models/${MODEL_ID}:generateContent?key=${API_KEY}`;

    try {
        console.log(`>>> Đang kết nối Farmily AI (${MODEL_ID})...`);
        
        const response = await fetch(URL, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({
                contents: [{ parts: [{ text: prompt }] }]
            })
        });

        const data = await response.json();

        if (data.error) {
            console.error("Google API Error:", data.error.message);
            throw new Error(data.error.message);
        }

        if (!data.candidates || !data.candidates[0].content) {
            throw new Error("AI không thể tạo nội dung vào lúc này.");
        }

        const rawText = data.candidates[0].content.parts[0].text;
        
        const jsonMatch = rawText.match(/\{[\s\S]*\}/);
        if (!jsonMatch) {
            console.log("Dữ liệu thô không phải JSON:", rawText);
            throw new Error("AI trả về định dạng không hợp lệ.");
        }

        return JSON.parse(jsonMatch[0]);
        
    } catch (error) {
        console.error("LỖI TẠI AI-PROVIDER:", error.message);
        throw error;
    }
};