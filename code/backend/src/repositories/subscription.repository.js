import { supabase } from "../config/supabase.js";

export const SubscriptionRepository = {
    // Create a new subscription
    async createSubscription(subData) {
        const { data, error } = await supabase
            .from("subscription")
            .insert({
                userid: subData.userid,
                contactid: subData.contactid,
                packageid: subData.packageid,
                totalmoney: subData.totalmoney,
                usernote: subData.usernote || null,
                paymentmethod: subData.paymentmethod
            })
            .select()
            .single();

        if (error) throw new Error(error.message);
        return data;
    },

    // Create subscription details (bulk insert)
    async createSubscriptionDetails(detailsData) {
        const { data, error } = await supabase
            .from("subscriptiondetail")
            .insert(detailsData)
            .select();

        if (error) throw new Error(error.message);
        return data;
    },

    // Get subscription by ID
    async getSubscriptionById(subscriptionId) {
        const { data, error } = await supabase
            .from("subscription")
            .select(`
        *,
        package (*),
        subscriptiondetail (
          *,
          product:productid (*)
        )
      `)
            .eq("subscriptionid", subscriptionId)
            .single();

        if (error) throw new Error(error.message);
        return data;
    },

    // Update subscription status/info if needed
    async updateSubscription(subscriptionId, updateData) {
        const { data, error } = await supabase
            .from("subscription")
            .update(updateData)
            .eq("subscriptionid", subscriptionId)
            .select()
            .single();

        if (error) throw new Error(error.message);
        return data;
    }
};
