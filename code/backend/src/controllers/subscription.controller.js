import { SubscriptionService } from "../services/subscription.service.js";

export const SubscriptionController = {
  async create(req, res) {
    try {
      const { packageid, usernote, totalmoney, subscriptiondetail, paymentMethod } = req.body;

      if (!packageid || !totalmoney || !subscriptiondetail || subscriptiondetail.length === 0 || !paymentMethod) {
        return res.status(400).json({ message: "Invalid input" });
      }

      const subscription = await SubscriptionService.create(req.user.userid, {
        packageid,
        contactid: req.body.contactid, // Dedicated page might need to send this too
        usernote,
        totalmoney,
        subscriptiondetail,
        paymentMethod,
      });

      res.status(201).json(subscription);
    } catch (error) {
      console.error(error);
      res.status(500).json({ message: "Internal server error" });
    }
  },

  async checkout(req, res, next) {
    try {
      res.json({ message: "checkout success" });
    } catch (err) {
      next(err);
    }
  },

  async getMySubscriptions(req, res, next) {
    try {
      const page = Number(req.query.page) || 1;
      const limit = Number(req.query.limit) || 10;
      const offset = (page - 1) * limit;

      const { data, pagination } = await SubscriptionService.getMySubscriptions(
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

