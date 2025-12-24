import { UserRepository } from "../repositories/user.repository.js";

export const ReceiptService = {
    async getMyReceipts(userid, limit, offset) {
        return await UserRepository.getMyReceipts(userid, limit, offset);
    }
}