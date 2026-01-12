import { VoucherService } from "../services/voucher.service.js";

export const VoucherController = {
    async getAvailableVouchers(req, res, next) {
        try {
            const { items } = req.body;

            // items should be an array of objects with productId
            if (!Array.isArray(items)) {
                return res.status(400).json({ message: "Items must be an array" });
            }

            const result = await VoucherService.getAvailableVouchers(items);

            res.json(result);
        } catch (err) {
            next(err);
        }
    },

    async getAllVouchers(req, res, next) {
        try {
            const result = await VoucherService.getAllVouchers();
            res.json(result);
        } catch (err) {
            next(err);
        }
    }
};
