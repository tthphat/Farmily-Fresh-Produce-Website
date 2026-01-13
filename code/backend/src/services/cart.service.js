import { supabase } from "../config/supabase.js";

export const CartService = {
    async getCart(userid) {
        const { data, error } = await supabase
            .from("usershoppingcart")
            .select("*, product(*)")
            .eq("userid", userid);

        if (error) throw error;
        return data;
    },

    async addToCart(userid, item) {
        // item: { productid, quantity, subscription_frequency }
        // As PK is (userid, productid), upsert works.
        const { data, error } = await supabase
            .from("usershoppingcart")
            .upsert({
                userid,
                productid: item.productid,
                quantity: item.quantity,
                subscription_frequency: item.subscription_frequency
            }, { onConflict: 'userid, productid' })
            .select();

        if (error) throw error;
        return data;
    },

    async updateItem(userid, productid, quantity, subscription_frequency) {
        const { data, error } = await supabase
            .from("usershoppingcart")
            .update({ quantity, subscription_frequency })
            .eq("userid", userid)
            .eq("productid", productid)
            .select();

        if (error) throw error;
        return data;
    },

    async removeItem(userid, productid) {
        const { error } = await supabase
            .from("usershoppingcart")
            .delete()
            .eq("userid", userid)
            .eq("productid", productid);

        if (error) throw error;
        return true;
    },

    async clearCart(userid) {
        const { error } = await supabase
            .from("usershoppingcart")
            .delete()
            .eq("userid", userid);

        if (error) throw error;
        return true;
    }
};
