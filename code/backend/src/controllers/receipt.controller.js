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
      res.json([]);
    } catch (err) {
      next(err);
    }
  }
};
