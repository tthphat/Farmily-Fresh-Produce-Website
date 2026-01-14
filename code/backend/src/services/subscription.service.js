import { SubscriptionRepository } from "../repositories/subscription.repository.js";
import { UserRepository } from "../repositories/user.repository.js";

export const SubscriptionService = {
  async create(userid, { packageid, contactid, usernote, totalmoney, subscriptiondetail, paymentMethod }) {
    // If no contactid, try to use user's default contact? 
    // Usually provided by frontend checkout flow though.

    const subscription = await SubscriptionRepository.createSubscription({
      userid,
      contactid,
      packageid: packageid || 1, // Default to 1 (Weekly) if not specified (Integrated Flow maps frequency to this)
      totalmoney,
      usernote,
      paymentmethod: paymentMethod
    });

    if (subscriptiondetail && subscriptiondetail.length > 0) {
      const details = subscriptiondetail.map(item => ({
        subscriptionid: subscription.subscriptionid,
        productid: item.productid || item.id,
        buyamount: item.buyamount || item.qty,
        productcost: item.productcost || item.price
      }));
      await SubscriptionRepository.createSubscriptionDetails(details);
    }

    return subscription;
  },

  async getMySubscriptions(userid, limit, offset) {
    return await UserRepository.getMySubscriptions(userid, limit, offset);
  }
};
