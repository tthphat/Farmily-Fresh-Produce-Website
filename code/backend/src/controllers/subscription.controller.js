import { SubscriptionService } from "../services/subscription.service.js";

export const SubscriptionController = {
  async create(req, res) {
    try {
      const { packageid, usernote, totalmoney, subscriptiondetail, paymentMethod } = req.body;

      // Validate input
      if (!packageid || !totalmoney || !subscriptiondetail || subscriptiondetail.length === 0 || !paymentMethod) {
        return res.status(400).json({ message: "Invalid input" });
      }

      // Call service to create subscription
      const subscription = await SubscriptionService.create({
        packageid,
        usernote,
        totalmoney,
        subscriptiondetail,
        paymentMethod, // Include payment method in the service call
      });

      res.status(201).json(subscription);
    } catch (error) {
      console.error(error);
      res.status(500).json({ message: "Internal server error" });
    }
  },

  async getByUser(req, res) {
    try {
      // Giả lập trả về danh sách subscription của người dùng
      const subscriptions = [
        {
          id: 1,
          packageid: 1,
          usernote: "Ghi chú mẫu",
          totalmoney: 500000,
          subscriptiondetail: [
            { productid: 1, buyamount: 2, productcost: 100000 },
          ],
          createdAt: new Date().toISOString(),
        },
      ];

      res.status(200).json(subscriptions);
    } catch (error) {
      console.error(error);
      res.status(500).json({ message: "Internal server error" });
    }
  },
};
