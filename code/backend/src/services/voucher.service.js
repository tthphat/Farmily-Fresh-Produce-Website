import { VoucherRepository } from "../repositories/voucher.repository.js";
import { supabase } from "../config/supabase.js";

export const VoucherService = {
    async getAvailableVouchers(items) {
        // items: array of { productId, ... }

        // 1. Get Distinct Product Type IDs from the items
        const productIds = items.map(item => item.productId);

        // If no items, probably no product vouchers relevant except "all products" ones?
        // But usually you are buying something.
        // Let's safe guard.

        let pTypeIds = [];
        if (productIds.length > 0) {
            const { data: products, error } = await supabase
                .from('product')
                .select('ptypeid')
                .in('productid', productIds);

            if (error) throw new Error(error.message);

            // Extract unique non-null ptypeids
            const uniqueIds = new Set(products.map(p => p.ptypeid).filter(id => id != null));
            pTypeIds = Array.from(uniqueIds);
        }

        // 2. Get Current Date (YYYY-MM-DD for simple comparison or ISO string)
        // PostgREST handles ISO strings well against DATE/TIMESTAMP columns.
        const currentDate = new Date().toISOString();

        // 3. Fetch Vouchers
        const shipVouchers = await VoucherRepository.getShipVouchers(currentDate);
        const productVouchers = await VoucherRepository.getProductVouchers(currentDate, pTypeIds);

        return {
            shipVouchers,
            productVouchers
        };
    },

    async getAllVouchers() {
        const shipVouchers = await VoucherRepository.getAllShipVouchers();
        const productVouchers = await VoucherRepository.getAllProductVouchers();
        return { shipVouchers, productVouchers };
    }
};
