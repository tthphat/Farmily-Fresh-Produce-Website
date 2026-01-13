import { supabase } from "../config/supabase.js";

export const RatingRepository = {
    // Upsert rating (Create or Update based on PK/Unique constraint)
    // Assuming constraint on (userid, productid) exists or we use ID.
    // Since we want ONE rating per user per product, we rely on composite unique key or manual check.
    // The plan specified upsert.
    async upsertRating(ratingData) {
        // 1. Check if rating exists (Fetch ALL matches to handle duplicates)
        const { data: existingList, error: findError } = await supabase
            .from("productrating")
            .select("ratingid, createdate")
            .eq("userid", ratingData.userid)
            .eq("productid", ratingData.productid)
            .order("createdate", { ascending: false }); // Newest first

        if (findError) throw new Error(findError.message);

        if (existingList && existingList.length > 0) {
            // 2. Duplicates found?
            const target = existingList[0]; // Most recent one

            if (existingList.length > 1) {
                // Cleanup duplicates!
                const duplicateIds = existingList.slice(1).map(r => r.ratingid);
                console.log(`[RatingRepository] Cleaning up ${duplicateIds.length} duplicate ratings for User ${ratingData.userid}, Product ${ratingData.productid}`);
                await supabase.from("productrating").delete().in("ratingid", duplicateIds);
            }

            // 3. Update the target
            const { data, error } = await supabase
                .from("productrating")
                .update({
                    rating: ratingData.rating,
                    comment: ratingData.comment,
                    image: ratingData.image,
                })
                .eq("ratingid", target.ratingid)
                .select()
                .single();

            if (error) throw new Error(error.message);
            return data;
        } else {
            // 4. Insert new
            const { data, error } = await supabase
                .from("productrating")
                .insert({
                    ...ratingData,
                    createdate: new Date()
                })
                .select()
                .single();

            if (error) throw new Error(error.message);
            return data;
        }
    },
    async findRating(userId, productId) {
        const { data, error } = await supabase
            .from("productrating")
            .select("*")
            .eq("userid", userId)
            .eq("productid", productId)
            .single();

        if (error && error.code !== "PGRST116") throw new Error(error.message); // PGRST116 is "No rows found"
        if (error && error.code !== "PGRST116") throw new Error(error.message); // PGRST116 is "No rows found"
        return data;
    },
    async getRatingById(ratingId) {
        const { data, error } = await supabase
            .from("productrating")
            .select("*")
            .eq("ratingid", ratingId)
            .single();
        if (error) throw new Error(error.message);
        return data;
    },
    async updateState(ratingId, newState) {
        const { error } = await supabase
            .from("productrating")
            .update({ state: newState })
            .eq("ratingid", ratingId);
        if (error) throw new Error(error.message);
        return true;
    }
};
