import { supabase } from "../config/supabase.js";

export const NewsService = {
    async getAll() {
        console.log("[NewsService] getAll called");
        const { data, error } = await supabase
            .from("news")
            .select("*")
            .order("createdat", { ascending: false });

        if (error) {
            console.error("[NewsService] getAll error:", error);
            throw error;
        }
        return data;
    },

    async getById(id) {
        const { data, error } = await supabase
            .from("news")
            .select("*")
            .eq("newsid", id)
            .single();

        if (error) {
            console.error("[NewsService.getById] error:", error);
            throw error;
        }
        return data;
    },

    async create(payload) {
        const { data, error } = await supabase
            .from("news")
            .insert({
                newstitle: payload.title,
                newsauthor: payload.author || "Farmily",
                newsimage: payload.image,
                newscontent: payload.content
            })
            .select()
            .single();

        if (error) throw error;
        return data;
    },

    async update(id, payload) {
        const updates = {};
        if (payload.title) updates.newstitle = payload.title;
        if (payload.author) updates.newsauthor = payload.author || "Farmily";
        if (payload.image) updates.newsimage = payload.image;
        if (payload.content) updates.newscontent = payload.content;

        const { data, error } = await supabase
            .from("news")
            .update(updates)
            .eq("newsid", id)
            .select()
            .single();

        if (error) throw error;
        return data;
    },

    async delete(id) {
        const { error } = await supabase
            .from("news")
            .delete()
            .eq("newsid", id);

        if (error) throw error;
        return { success: true };
    }
};