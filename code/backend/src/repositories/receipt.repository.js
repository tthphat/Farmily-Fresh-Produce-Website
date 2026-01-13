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

    // Admin: Get all receipts with optional state filter
    async getAllReceipts(limit, offset, state = null) {
        // Count query
        let countQuery = supabase.from("receipt").select("*", { count: "exact", head: true });
        if (state) countQuery = countQuery.eq("receipt_state", state);
        const { count, error: countError } = await countQuery;
        if (countError) throw countError;

        // Data query with joins
        let query = supabase.from("receipt").select(`
            receiptid,
            receipt_state,
            shipcost,
            totalmoney,
            createdat,
            paymentmethod,
            usernote,
            user:userid ( userid, email, fullname ),
            usercontact:contactid ( phonenumber, address, receiver ),
            receiptdetail ( product:productid ( productid, productname, productimage ), buyamount, productcost )
        `);

        if (state) query = query.eq("receipt_state", state);
        query = query.order("createdat", { ascending: false }).range(offset, offset + limit - 1);

        const { data, error } = await query;
        if (error) throw error;

        return {
            data,
            pagination: {
                page: Math.floor(offset / limit) + 1,
                limit,
                totalPages: Math.ceil(count / limit),
                totalItems: count
            }
        };
    },

    // Admin: Update receipt state (only "đang giao" and "đã giao" allowed)
    async updateReceiptState(receiptId, newState) {
        const validStates = ["đang giao", "đã giao"];
        if (!validStates.includes(newState)) {
            throw new Error(`Invalid state. Admin can only update to: ${validStates.join(", ")}`);
        }

        const { data, error } = await supabase
            .from("receipt")
            .update({ receipt_state: newState })
            .eq("receiptid", receiptId)
            .select()
            .single();

        if (error) throw error;
        return data;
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
