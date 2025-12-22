import { ReceiptService } from "../services/receipt.service.js";

export const ReceiptController = {
  async checkout(req, res, next) {
    try {
      res.json({ message: "checkout success" });
    } catch (err) {
      next(err);
    }
  },

  async getMyReceipts(req, res, next) {
    try {
      const page = Number(req.query.page) || 1;
      const limit = Number(req.query.limit) || 10;
      const offset = (page - 1) * limit;

      const { data, pagination } = await ReceiptService.getMyReceipts(
        req.user.userid,
        limit,
        offset
      );

      res.json({
        data,
        pagination,
      });
    } catch (err) {
      next(err);
    }
  },

};
