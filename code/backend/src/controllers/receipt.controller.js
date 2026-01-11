import { ReceiptService } from "../services/receipt.service.js";

export const ReceiptController = {
  async checkout(req, res, next) {
    try {
      const userId = req.user.userid; // Assumes verifyToken middleware adds user info to req.user
      const {
        contactId,
        receiver,
        address,
        phone,
        shipCost,
        totalMoney,
        userNote,
        sVoucherId,
        shipvoucher,
        pVoucherId,
        productvoucher,
        payingMethod,
        items // Array of { productId, quantity, price }
      } = req.body;

      // Basic Validation
      if (!items || items.length === 0) {
        throw new Error("Cannot checkout with empty cart");
      }
      if (!payingMethod) {
        throw new Error("Payment method is required");
      }
      // Validate address info if contactId is missing
      if (!contactId) {
        if (!receiver || !address || !phone) {
          throw new Error("Delivery address information (name, address, phone) is required if no contact ID is provided.");
        }
      }

      const receipt = await ReceiptService.checkout(userId, {
        contactId,
        receiver,
        address,
        phoneNumber: phone,
        shipCost,
        totalMoney,
        userNote,
        sVoucherId: sVoucherId || shipvoucher,
        pVoucherId: pVoucherId || productvoucher,
        payingMethod,
        details: items
      });

      res.status(201).json({
        message: "Checkout successful",
        receiptId: receipt.receiptid
      });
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

  // Admin: Get all receipts with optional state filter
  async getAllReceipts(req, res, next) {
    try {
      const page = Number(req.query.page) || 1;
      const limit = Number(req.query.limit) || 10;
      const offset = (page - 1) * limit;
      const state = req.query.state || null; // Optional filter: "đã đặt", "đang giao", "đã giao"

      const { data, pagination } = await ReceiptService.getAllReceipts(limit, offset, state);
      res.json({ data, pagination });
    } catch (err) {
      next(err);
    }
  },

  // Admin: Update receipt state
  async updateReceiptState(req, res, next) {
    try {
      const { id } = req.params;
      const { state } = req.body;

      if (!state) {
        return res.status(400).json({ error: "State is required" });
      }

      const updated = await ReceiptService.updateReceiptState(id, state);
      res.json({ message: "Receipt state updated", data: updated });
    } catch (err) {
      next(err);
    }
  },

  // User: Confirm order received
  async confirmOrderReceived(req, res, next) {
    try {
      const { id } = req.params;
      const userId = req.user.userid;

      // Ensure body has state='đã giao' for consistency, though service forces it.
      // Or just ignore body and treat this endpoint as "confirm received" action.
      // The frontend sends { state: 'đã giao' } but we can ignore it and just trigger logic.

      const updated = await ReceiptService.confirmOrderReceived(userId, id);
      res.json({ message: "Order confirmed received", data: updated });
    } catch (err) {
      next(err);
    }
  },

};
