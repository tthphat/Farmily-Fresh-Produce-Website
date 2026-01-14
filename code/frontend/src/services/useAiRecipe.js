import { useState } from 'react';
import { fetchAIRecipe } from '@/services/ai';

export const useAiRecipe = () => {
    const [recipes, setRecipes] = useState([]);
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState(null);

    const getRecipes = async (id) => {
        setLoading(true);
        setError(null);
        try {
            const data = await fetchAIRecipe(id);
            if (data.error) {
                throw new Error(data.message || data.error);
            }
            setRecipes(data.recipes);
        } catch (err) {
            console.error("AI Recipe Error:", err);
            setError(err.message || "Có lỗi xảy ra khi gọi AI.");
            // Re-throw if you want the component to handle it too, but state is usually enough
            throw err;
        } finally {
            setLoading(false);
        }
    };

    const resetRecipes = () => {
        setRecipes([]);
        setError(null);
    }
    return { recipes, loading, error, getRecipes, setRecipes, resetRecipes };
};