import { supabase } from "../config/supabase.js";

export const VoucherRepository = {
    async getShipVouchers(currentDate) {
        const { data, error } = await supabase
            .from("shipvoucher")
            .select("*")
            .lte("startdate", currentDate)
            .gte("enddate", currentDate);

        if (error) throw new Error(error.message);
        return data;
    },

    async getProductVouchers(currentDate, pTypeIds) {
        // pTypeIds is an array of IDs.
        // Logic: ptypeid IS NULL OR ptypeid IN (ids)

        // Supabase filter string for OR logic:
        // ptypeid.is.null,ptypeid.in.(id1,id2,...)

        const idsString = pTypeIds.length > 0 ? `(${pTypeIds.join(",")})` : '()';
        const orFilter = `ptypeid.is.null,ptypeid.in.${idsString}`;

        // Note: If pTypeIds is empty, we only want ptypeid.is.null. 
        // .in.() might be invalid or return nothing.
        // Let's handle the string construction carefully.

        let filterString = "ptypeid.is.null";
        if (pTypeIds.length > 0) {
            filterString += `,ptypeid.in.(${pTypeIds.join(",")})`;
        }

        const { data, error } = await supabase
            .from("productvoucher")
            .select("*, producttype(ptypename)")
            .lte("startdate", currentDate)
            .gte("enddate", currentDate)
            .or(filterString);

        if (error) throw new Error(error.message);
        return data;
    },

    async getAllShipVouchers() {
        const { data, error } = await supabase
            .from("shipvoucher")
            .select("*");
        if (error) throw new Error(error.message);
        return data;
    },

    async getAllProductVouchers() {
        const { data, error } = await supabase
            .from("productvoucher")
            .select("*, producttype(ptypename)");
        if (error) throw new Error(error.message);
        return data;
    }
};
