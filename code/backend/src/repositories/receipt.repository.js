import { supabase } from "../config/supabase.js";

export const ReceiptRepository = {
    // Create a new receipt
    async createReceipt(receiptData) {
        const { data, error } = await supabase
            .from("receipt")
            .insert({
                ...receiptData,
                receipt_state: "đã đặt"  // Default state when creating receipt
            })
            .select()
            .single();

        if (error) throw new Error(error.message);
        return data;
    },

    // Create receipt details (bulk insert)
    async createReceiptDetails(detailsData) {
        const { data, error } = await supabase
            .from("receiptdetail")
            .insert(detailsData)
            .select();

        if (error) throw new Error(error.message);
        return data;
    },

    // Get receipt by ID
    async getReceiptById(receiptId) {
        const { data, error } = await supabase
            .from("receipt")
            .select(`
        *,
        receiptdetail (
          *,
          product:productid (
            productname,
            productimage,
            unit,
            unitamount
          )
        )
      `)
            .eq("receiptid", receiptId)
            .single();

        if (error) throw new Error(error.message);
        return data;
    },

    // Check if user has purchased a product (only counts delivered orders)
    async hasPurchased(userId, productId) {
        // Query receiptdetail -> receipt to match userid and receipt_state
        // Supabase allows filtering on joined tables
        const { data, error, count } = await supabase
            .from("receiptdetail")
            .select("*, receipt!inner(userid, receipt_state)", { count: "exact", head: true })
            .eq("productid", productId)
            .eq("receipt.userid", userId)
            .eq("receipt.receipt_state", "đã giao");

        if (error) throw error;
        return count > 0;
    },

    async updateReceiptStatus(receiptId, status) {
        const { data, error } = await supabase
            .from("receipt")
            .update({ receipt_state: status })
            .eq("receiptid", receiptId)
            .select();

        if (error) throw new Error(error.message);
        return data;
    }
};
