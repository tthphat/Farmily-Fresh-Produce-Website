import { supabase } from "../config/supabase.js";

export const ReceiptRepository = {
    // Create a new receipt
    async createReceipt(receiptData) {
        const { data, error } = await supabase
            .from("receipt")
            .insert(receiptData)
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
    }
};
