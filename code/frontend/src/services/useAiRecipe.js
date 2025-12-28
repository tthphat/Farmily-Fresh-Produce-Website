// frontend/src/hooks/useAiRecipe.js
import { useState } from 'react';
import { fetchAIRecipe } from '@/services/ai';

export const useAiRecipe = () => {
    const [recipes, setRecipes] = useState([]);
    const [loading, setLoading] = useState(false);

    const getRecipes = async (id) => {
        setLoading(true);
        try {
            const data = await fetchAIRecipe(id);
            setRecipes(data.recipes);
        } finally {
            setLoading(false);
        }
    };

    const resetRecipes = () => setRecipes([]);
    return { recipes, loading, getRecipes, setRecipes };
};