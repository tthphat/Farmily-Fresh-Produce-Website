
import { supabase } from "../config/supabase.js";

export const ProductTypeController = {
    async getAll(req, res, next) {
        try {
            const { data, error } = await supabase.from("producttype").select("*");
            if (error) throw new Error(error.message);
            res.json(data);
        } catch (err) {
            next(err);
        }
    }
};
