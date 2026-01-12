import { UserRepository } from "../repositories/user.repository.js";

export const SubscriptionService = {
  async create({ packageid, usernote, totalmoney, subscriptiondetail, paymentMethod }) {
    // Giả lập lưu trữ subscription vào cơ sở dữ liệu
    const newSubscription = {
      id: Date.now(), // Tạo ID giả lập
      packageid,
      usernote,
      totalmoney,
      subscriptiondetail,
      paymentMethod,
      createdAt: new Date().toISOString(),
    };

    console.log("Subscription created:", newSubscription);

    // Trả về subscription vừa tạo
    return newSubscription;
  },

  async getMySubscriptions(userid, limit, offset) {
    return await UserRepository.getMySubscriptions(userid, limit, offset);
  }

};
