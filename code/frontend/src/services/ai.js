// frontend/src/services/ai.js
export const fetchAIRecipe = async (productId) => {
    const res = await fetch('http://localhost:5000/api/ai/generate-recipe', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ productId })
    });
    return res.json();
};